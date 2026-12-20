# Content Quality Audit Report (`CONTENT_QUALITY_REPORT.md`)

- Generated: 2026-12-20T10:26:55.779Z
- Topics Audited: **1353** across **12** domains
- **Confirmed Errors:** 250
- **Potential Inconsistencies:** 1
- **Manual Review Required:** 1
- **Missing Information:** 555
- **Informational Warnings:** 1158

- Desktop EN Knowledge Base Export: `15 256 162 bytes`, Missing topics: **0**

## Categorized Finding Counts

| Bucket | Code | Count | Meaning |
|---|---|---:|---|
| `confirmedErrors` | `MISSING_I18N_UK` | 125 | MISSING_I18N_UK |
| `confirmedErrors` | `MISSING_I18N_PL` | 125 | MISSING_I18N_PL |
| `potentialInconsistencies` | `OVERCLAIM_GUARANTEED_CLAIM` | 1 | OVERCLAIM_GUARANTEED_CLAIM |
| `manualReviewRequired` | `OVERCLAIM_ZERO_DOWNTIME` | 1 | OVERCLAIM_ZERO_DOWNTIME |
| `missingInformation` | `MISSING_DESIGN_BRIEF` | 444 | Baseline/early topics without explicit `designBrief` (mainly legacy domains; prioritized alongside depth expansions) |
| `missingInformation` | `MISSING_EXPECTED_OUTPUT` | 111 | Legacy/non-Batch topics omitting explicit `expected` verification block |
| `informationalWarnings` | `MISSING_PLATFORM_VERSION` | 323 | CLI platform label lacks explicit OS release number |
| `informationalWarnings` | `MISSING_RISK_OR_PREREQ` | 507 | Baseline topics missing explicit precondition/risk note in `architectureDetails` |
| `informationalWarnings` | `MISSING_ROLLBACK_NOTE` | 176 | Configuration/verification blocks lacking explicit rollback/backout guidance |
| `informationalWarnings` | `VAGUE_CLI_PLATFORM` | 149 | CLI platform label missing clear OS/tool token |
| `informationalWarnings` | `MISSING_LAB_PREREQUISITES` | 3 | MISSING_LAB_PREREQUISITES |

## What Static Analysis Cannot Detect (Requires Human/Lab Review)

- Live vendor CLI semantic compilation and hardware ASIC/version-specific command availability (must be verified on target OS/lab or official docs).
- Authentic prose accuracy when statements are technically flawed without trigger phrases (addressed by manual sampling & independent review).
- Semantic cross-device routing/ACL/NAT reachability, return-path symmetry, and subtle logic flaws that parse syntactically clean without failing static rules.
- Interactive web-portal UI/JS-SPA documentation accuracy where automated HTTP checks only verify 200 shell or login redirects.
- Runtime Linux kernel namespace, Containerlab FRR/cEOS, eBPF dataplane, and physical transceiver/PoE behavior (requires Linux/hardware labs).

## 1. Confirmed Errors (Must Fix Before Release) (250)

- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-arch-planes/sdwan5d1-arch-evolution-vs-mpls`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-arch-planes/sdwan5d1-arch-evolution-vs-mpls`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-arch-planes/sdwan5d1-arch-manager-vmanage`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-arch-planes/sdwan5d1-arch-manager-vmanage`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-arch-planes/sdwan5d1-arch-controller-vsmart`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-arch-planes/sdwan5d1-arch-controller-vsmart`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-arch-planes/sdwan5d1-arch-validator-vbond`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-arch-planes/sdwan5d1-arch-validator-vbond`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-arch-planes/sdwan5d1-arch-plane-separation`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-arch-planes/sdwan5d1-arch-plane-separation`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-arch-planes/sdwan5d1-arch-hosting-models`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-arch-planes/sdwan5d1-arch-hosting-models`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-arch-planes/sdwan5d1-arch-cedge-vs-vedge`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-arch-planes/sdwan5d1-arch-cedge-vs-vedge`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-arch-planes/sdwan5d1-arch-platform-c8200-c8300`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-arch-planes/sdwan5d1-arch-platform-c8200-c8300`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-arch-planes/sdwan5d1-arch-platform-c8500-hub`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-arch-planes/sdwan5d1-arch-platform-c8500-hub`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-arch-planes/sdwan5d1-arch-platform-c8000v-cloud`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-arch-planes/sdwan5d1-arch-platform-c8000v-cloud`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-arch-planes/sdwan5d1-arch-modern-vs-legacy-terms`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-arch-planes/sdwan5d1-arch-modern-vs-legacy-terms`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-arch-planes/sdwan5d1-arch-design-50site-mfg`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-arch-planes/sdwan5d1-arch-design-50site-mfg`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-arch-planes/sdwan5d1-arch-multivendor-comparison`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-arch-planes/sdwan5d1-arch-multivendor-comparison`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-identities-onboarding/sdwan5d1-onb-system-ip-site-id`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-identities-onboarding/sdwan5d1-onb-system-ip-site-id`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-identities-onboarding/sdwan5d1-onb-pki-root-ent-ca`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-identities-onboarding/sdwan5d1-onb-pki-root-ent-ca`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-identities-onboarding/sdwan5d1-onb-device-certs-whitelist`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-identities-onboarding/sdwan5d1-onb-device-certs-whitelist`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-identities-onboarding/sdwan5d1-onb-pnp-ztp-flow`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-identities-onboarding/sdwan5d1-onb-pnp-ztp-flow`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-identities-onboarding/sdwan5d1-onb-manual-bootstrap`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-identities-onboarding/sdwan5d1-onb-manual-bootstrap`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-identities-onboarding/sdwan5d1-onb-dtls-tls-control`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-identities-onboarding/sdwan5d1-onb-dtls-tls-control`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-identities-onboarding/sdwan5d1-onb-vbond-redundancy`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-identities-onboarding/sdwan5d1-onb-vbond-redundancy`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-identities-onboarding/sdwan5d1-onb-controller-affinity`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-identities-onboarding/sdwan5d1-onb-controller-affinity`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-identities-onboarding/sdwan5d1-onb-nat-types-stun`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-identities-onboarding/sdwan5d1-onb-nat-types-stun`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-identities-onboarding/sdwan5d1-onb-cert-expiry-renewal`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-identities-onboarding/sdwan5d1-onb-cert-expiry-renewal`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-identities-onboarding/sdwan5d1-onb-control-firewall-ports`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-identities-onboarding/sdwan5d1-onb-control-firewall-ports`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-identities-onboarding/sdwan5d1-onb-tshoot-control-down`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-identities-onboarding/sdwan5d1-onb-tshoot-control-down`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-vpn-tloc-transport/sdwan5d1-vpn-0-transport-design`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-vpn-tloc-transport/sdwan5d1-vpn-0-transport-design`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-vpn-tloc-transport/sdwan5d1-vpn-512-mgmt-oob`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-vpn-tloc-transport/sdwan5d1-vpn-512-mgmt-oob`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-vpn-tloc-transport/sdwan5d1-vpn-service-segmentation`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-vpn-tloc-transport/sdwan5d1-vpn-service-segmentation`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-vpn-tloc-transport/sdwan5d1-vpn-tunnel-interface-opts`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-vpn-tloc-transport/sdwan5d1-vpn-tunnel-interface-opts`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-vpn-tloc-transport/sdwan5d1-tloc-anatomy-colors`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-vpn-tloc-transport/sdwan5d1-tloc-anatomy-colors`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-vpn-tloc-transport/sdwan5d1-tloc-restrict-matrix`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-vpn-tloc-transport/sdwan5d1-tloc-restrict-matrix`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-vpn-tloc-transport/sdwan5d1-tloc-extension-l2-l3`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-vpn-tloc-transport/sdwan5d1-tloc-extension-l2-l3`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-vpn-tloc-transport/sdwan5d1-tloc-carrier-nat-public`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-vpn-tloc-transport/sdwan5d1-tloc-carrier-nat-public`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-vpn-tloc-transport/sdwan5d1-bfd-liveness-architecture`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-vpn-tloc-transport/sdwan5d1-bfd-liveness-architecture`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-vpn-tloc-transport/sdwan5d1-bfd-tuning-flaps`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-vpn-tloc-transport/sdwan5d1-bfd-tuning-flaps`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-vpn-tloc-transport/sdwan5d1-ipsec-key-rotation-ike`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-vpn-tloc-transport/sdwan5d1-ipsec-key-rotation-ike`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-vpn-tloc-transport/sdwan5d1-mtu-pmtud-mss-clamping`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-vpn-tloc-transport/sdwan5d1-mtu-pmtud-mss-clamping`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-omp-deep-mastery/sdwan5d1-omp-session-lifecycle`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-omp-deep-mastery/sdwan5d1-omp-session-lifecycle`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-omp-deep-mastery/sdwan5d1-omp-route-types-vroute`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-omp-deep-mastery/sdwan5d1-omp-route-types-vroute`: Missing pl translation entry.
- **[MISSING_I18N_UK]** `cisco/sdwan-expert-masterclass/sdwan-omp-deep-mastery/sdwan5d1-omp-bestpath-order-full`: Missing uk translation entry.
- **[MISSING_I18N_PL]** `cisco/sdwan-expert-masterclass/sdwan-omp-deep-mastery/sdwan5d1-omp-bestpath-order-full`: Missing pl translation entry.
- ... plus 170 more in `CONTENT_QUALITY_REPORT.json`.

## 2. Potential Inconsistencies (1)

- **[OVERCLAIM_GUARANTEED_CLAIM]** `cisco/sdwan-expert-masterclass/sdwan-arch-planes/sdwan5d1-arch-design-50site-mfg.interviewQA[0]`: Absolute or overly broad engineering claim requires nuance/boundary conditions. — _"Why do corporate offices get dual-DIA while manufacturing plants keep MPLS + DIA in this blueprint? B1-B2: Offices mostly use cloud SaaS where cheap Internet is fine, while plants "_

## 3. Manual Review Required (1)

- **[OVERCLAIM_ZERO_DOWNTIME]** `cisco/sdwan-expert-masterclass/sdwan-ops-auto-career/sdwan5d1-car-design-defense-rubric.architectureDetails[2]`: Absolute or overly broad engineering claim requires nuance/boundary conditions. — _"Never defend an untested claim as fact ("zero downtime guaranteed"). **Risk:** Hiding known limitations or labeling opinions as absolutes destroys credibility instantly during ARB/"_

## 4. Missing Information (555)

- **[MISSING_DESIGN_BRIEF]** `core-engineering/switching-l2-resilience/stp-rstp-mstp/stp-rstp-mstp-deep-dive`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/switching-l2-resilience/stp-rstp-mstp/stp-rstp-mstp-deep-dive`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/switching-l2-resilience/l2-loop-protection/l2-loop-protection-guards`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/switching-l2-resilience/l2-loop-protection/l2-loop-protection-guards`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/switching-l2-resilience/lag-mlag-architecture/lacp-mlag-vpc-vsx`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/switching-l2-resilience/lag-mlag-architecture/lacp-mlag-vpc-vsx`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/switching-l2-resilience/vlans-qinq-fhrp/vlans-8021q-qinq-fhrp`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/switching-l2-resilience/vlans-qinq-fhrp/vlans-8021q-qinq-fhrp`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/switching-l2-resilience/l2-security-macsec/l2-security-dai-macsec`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/switching-l2-resilience/l2-security-macsec/l2-security-dai-macsec`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/routing-ospf-bgp-evpn/ospf-deep-dive/ospf-adjacency-states-lsas`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/routing-ospf-bgp-evpn/ospf-deep-dive/ospf-adjacency-states-lsas`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/routing-ospf-bgp-evpn/ospf-deep-dive/ospf-adjacency-failures`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/routing-ospf-bgp-evpn/ospf-deep-dive/ospf-adjacency-failures`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/routing-ospf-bgp-evpn/bgp-deep-dive/bgp-attributes-path-selection`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/routing-ospf-bgp-evpn/bgp-deep-dive/bgp-attributes-path-selection`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/routing-ospf-bgp-evpn/bgp-deep-dive/bgp-communities-rpki-graceful-restart`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/routing-ospf-bgp-evpn/bgp-deep-dive/bgp-communities-rpki-graceful-restart`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/routing-ospf-bgp-evpn/evpn-vxlan-overlay/evpn-vxlan-architecture`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/routing-ospf-bgp-evpn/evpn-vxlan-overlay/evpn-vxlan-architecture`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/dark-fiber-optics/fiber-physics-standards/smf-vs-mmf-dispersion`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/dark-fiber-optics/fiber-physics-standards/smf-vs-mmf-dispersion`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/dark-fiber-optics/optical-transceivers-reach/transceivers-10g-400g-zr`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/dark-fiber-optics/optical-transceivers-reach/transceivers-10g-400g-zr`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/dark-fiber-optics/dark-fiber-cwdm-dwdm/cwdm-dwdm-roadm-edfa`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/dark-fiber-optics/dark-fiber-cwdm-dwdm/cwdm-dwdm-roadm-edfa`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/dark-fiber-optics/optical-diagnostics-otdr/diagnosing-low-rx-otdr`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/dark-fiber-optics/optical-diagnostics-otdr/diagnosing-low-rx-otdr`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/dark-fiber-optics/optical-redundancy-protection/optical-redundancy-olp-bfd`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/dark-fiber-optics/optical-redundancy-protection/optical-redundancy-olp-bfd`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/security-zero-trust/segmentation-ztna-sase/zero-trust-microsegmentation-sase`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/security-zero-trust/segmentation-ztna-sase/zero-trust-microsegmentation-sase`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/monitoring-observability/wireshark-packet-analysis/wireshark-tcp-tls-diagnostics`: Topic has no structured designBrief.
- **[MISSING_EXPECTED_OUTPUT]** `core-engineering/monitoring-observability/wireshark-packet-analysis/wireshark-tcp-tls-diagnostics`: Topic has CLI configurations but lacks expected verification summary.
- **[MISSING_DESIGN_BRIEF]** `core-engineering/monitoring-observability/telemetry-snmp-gnmi/solarwinds-vs-gnmi-observability`: Topic has no structured designBrief.
- ... plus 520 more in `CONTENT_QUALITY_REPORT.json`.

## 5. Informational Warnings (Summary Sample) (1158)

- **[MISSING_PLATFORM_VERSION]** `core-engineering/switching-l2-resilience/stp-rstp-mstp/stp-rstp-mstp-deep-dive#cli[0]`: Platform "Cisco IOS-XE / Arista EOS / Aruba AOS-CX Pattern" omits explicit OS/software version.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/switching-l2-resilience/stp-rstp-mstp/stp-rstp-mstp-deep-dive#cli[1]`: Platform "HPE Aruba AOS-CX" omits explicit OS/software version.
- **[MISSING_RISK_OR_PREREQ]** `core-engineering/switching-l2-resilience/l2-loop-protection/l2-loop-protection-guards`: No explicit preconditions or operational risk warning detected in architectureDetails.
- **[MISSING_ROLLBACK_NOTE]** `core-engineering/switching-l2-resilience/l2-loop-protection/l2-loop-protection-guards`: Configuration examples lack explicit rollback guidance.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/switching-l2-resilience/l2-loop-protection/l2-loop-protection-guards#cli[0]`: Platform "Cisco IOS-XE / Arista EOS" omits explicit OS/software version.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/switching-l2-resilience/lag-mlag-architecture/lacp-mlag-vpc-vsx#cli[0]`: Platform "Arista EOS" omits explicit OS/software version.
- **[MISSING_RISK_OR_PREREQ]** `core-engineering/switching-l2-resilience/vlans-qinq-fhrp/vlans-8021q-qinq-fhrp`: No explicit preconditions or operational risk warning detected in architectureDetails.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/switching-l2-resilience/vlans-qinq-fhrp/vlans-8021q-qinq-fhrp#cli[0]`: Platform "Cisco IOS-XE" omits explicit OS/software version.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/switching-l2-resilience/l2-security-macsec/l2-security-dai-macsec#cli[0]`: Platform "Cisco IOS-XE" omits explicit OS/software version.
- **[MISSING_RISK_OR_PREREQ]** `core-engineering/routing-ospf-bgp-evpn/ospf-deep-dive/ospf-adjacency-states-lsas`: No explicit preconditions or operational risk warning detected in architectureDetails.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/routing-ospf-bgp-evpn/ospf-deep-dive/ospf-adjacency-states-lsas#cli[0]`: Platform "Cisco IOS-XE" omits explicit OS/software version.
- **[MISSING_RISK_OR_PREREQ]** `core-engineering/routing-ospf-bgp-evpn/ospf-deep-dive/ospf-adjacency-failures`: No explicit preconditions or operational risk warning detected in architectureDetails.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/routing-ospf-bgp-evpn/ospf-deep-dive/ospf-adjacency-failures#cli[0]`: Platform "Cisco IOS-XE / NX-OS / Arista EOS" omits explicit OS/software version.
- **[MISSING_ROLLBACK_NOTE]** `core-engineering/routing-ospf-bgp-evpn/bgp-deep-dive/bgp-attributes-path-selection`: Configuration examples lack explicit rollback guidance.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/routing-ospf-bgp-evpn/bgp-deep-dive/bgp-attributes-path-selection#cli[0]`: Platform "Cisco IOS-XE / FRR / Arista EOS Pattern" omits explicit OS/software version.
- **[MISSING_RISK_OR_PREREQ]** `core-engineering/routing-ospf-bgp-evpn/bgp-deep-dive/bgp-communities-rpki-graceful-restart`: No explicit preconditions or operational risk warning detected in architectureDetails.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/routing-ospf-bgp-evpn/bgp-deep-dive/bgp-communities-rpki-graceful-restart#cli[0]`: Platform "Cisco IOS-XR / FRRouting / Arista EOS Concept" omits explicit OS/software version.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/routing-ospf-bgp-evpn/evpn-vxlan-overlay/evpn-vxlan-architecture#cli[0]`: Platform "Arista EOS / Cisco NX-OS Pattern" omits explicit OS/software version.
- **[MISSING_RISK_OR_PREREQ]** `core-engineering/dark-fiber-optics/fiber-physics-standards/smf-vs-mmf-dispersion`: No explicit preconditions or operational risk warning detected in architectureDetails.
- **[MISSING_ROLLBACK_NOTE]** `core-engineering/dark-fiber-optics/fiber-physics-standards/smf-vs-mmf-dispersion`: Configuration examples lack explicit rollback guidance.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/dark-fiber-optics/fiber-physics-standards/smf-vs-mmf-dispersion#cli[0]`: Platform "Arista EOS / Cisco IOS-XE / NX-OS" omits explicit OS/software version.
- **[MISSING_ROLLBACK_NOTE]** `core-engineering/dark-fiber-optics/optical-transceivers-reach/transceivers-10g-400g-zr`: Configuration examples lack explicit rollback guidance.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/dark-fiber-optics/optical-transceivers-reach/transceivers-10g-400g-zr#cli[0]`: Platform "Arista EOS / Cisco IOS-XR" omits explicit OS/software version.
- **[MISSING_RISK_OR_PREREQ]** `core-engineering/dark-fiber-optics/dark-fiber-cwdm-dwdm/cwdm-dwdm-roadm-edfa`: No explicit preconditions or operational risk warning detected in architectureDetails.
- **[MISSING_ROLLBACK_NOTE]** `core-engineering/dark-fiber-optics/dark-fiber-cwdm-dwdm/cwdm-dwdm-roadm-edfa`: Configuration examples lack explicit rollback guidance.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/dark-fiber-optics/dark-fiber-cwdm-dwdm/cwdm-dwdm-roadm-edfa#cli[0]`: Platform "Cisco IOS-XR / Optical Line System Concept" omits explicit OS/software version.
- **[MISSING_RISK_OR_PREREQ]** `core-engineering/dark-fiber-optics/optical-diagnostics-otdr/diagnosing-low-rx-otdr`: No explicit preconditions or operational risk warning detected in architectureDetails.
- **[MISSING_ROLLBACK_NOTE]** `core-engineering/dark-fiber-optics/optical-diagnostics-otdr/diagnosing-low-rx-otdr`: Configuration examples lack explicit rollback guidance.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/dark-fiber-optics/optical-diagnostics-otdr/diagnosing-low-rx-otdr#cli[0]`: Platform "Cisco IOS-XE / Arista EOS / Junos" omits explicit OS/software version.
- **[MISSING_RISK_OR_PREREQ]** `core-engineering/dark-fiber-optics/optical-redundancy-protection/optical-redundancy-olp-bfd`: No explicit preconditions or operational risk warning detected in architectureDetails.
- **[MISSING_ROLLBACK_NOTE]** `core-engineering/dark-fiber-optics/optical-redundancy-protection/optical-redundancy-olp-bfd`: Configuration examples lack explicit rollback guidance.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/dark-fiber-optics/optical-redundancy-protection/optical-redundancy-olp-bfd#cli[0]`: Platform "Cisco IOS-XE / Arista EOS Pattern" omits explicit OS/software version.
- **[MISSING_ROLLBACK_NOTE]** `core-engineering/security-zero-trust/segmentation-ztna-sase/zero-trust-microsegmentation-sase`: Configuration examples lack explicit rollback guidance.
- **[MISSING_PLATFORM_VERSION]** `core-engineering/security-zero-trust/segmentation-ztna-sase/zero-trust-microsegmentation-sase#cli[0]`: Platform "Cisco IOS-XE Pattern" omits explicit OS/software version.
- **[MISSING_RISK_OR_PREREQ]** `core-engineering/monitoring-observability/telemetry-snmp-gnmi/solarwinds-vs-gnmi-observability`: No explicit preconditions or operational risk warning detected in architectureDetails.
- ... plus 1123 more in `CONTENT_QUALITY_REPORT.json`.
