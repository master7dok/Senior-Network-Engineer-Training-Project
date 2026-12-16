# Curriculum inventory • 2026-12-16

Before and after counts use the 17469d4 checkout and the additive curriculum modules. Each cell shows baseline → current. Design counts separately tagged whiteboard briefs. Older architecture explanations are excluded from that count. Labs include worksheets and simulations. Blocks include verification commands, GUI instructions, configuration, code and fixtures. They are not all executable CLI examples. See FORTINET_BACKLOG.md for the dedicated comparison against 6fac746.

|Domain|Topics|Interview Q&A|Blocks|Troubleshooting|Labs|Design|PL / UK topic overlays|Remaining topics|
|---|---:|---:|---:|---:|---:|---:|---:|---:|
|Core & Cross-Vendor Engineering|27 → 60|36 → 103|43 → 109|28 → 61|27 → 60|0 → 1|60 / 60|0|
|Cisco Systems|17 → 79|24 → 155|21 → 141|28 → 101|17 → 79|0 → 18|79 / 79|0|
|HPE Aruba Networking|14 → 44|28 → 95|21 → 81|23 → 57|14 → 44|0 → 3|44 / 44|0|
|Palo Alto Networks|15 → 64|27 → 129|16 → 114|16 → 69|15 → 64|0 → 5|64 / 64|0|
|Fortinet|7 → 98|9 → 321|7 → 308|7 → 116|7 → 98|0 → 25|98 / 98|0|
|Juniper Networks|10 → 35|18 → 70|14 → 64|13 → 38|10 → 35|0 → 4|35 / 35|0|
|Arista Networks|10 → 30|13 → 55|10 → 50|11 → 31|10 → 30|0 → 3|30 / 30|0|
|Extreme Networks|6 → 25|11 → 51|6 → 44|8 → 27|6 → 25|0 → 3|25 / 25|0|
|Cloud Networking|0 → 30|0 → 63|0 → 64|0 → 30|0 → 30|0 → 6|30 / 30|0|
|Application and Security Services|0 → 40|0 → 82|0 → 82|0 → 40|0 → 40|0 → 7|40 / 40|0|
|Network Automation|0 → 30|0 → 62|0 → 60|0 → 30|0 → 30|0 → 2|30 / 30|0|
|Total|106 → 535|166 → 1186|138 → 1117|134 → 600|106 → 535|0 → 77|535 / 535|0|

## Procedure labels

Display hints from command-context.js are pattern matches across all blocks. Each block has one primary hint. Mixed procedures can contain additional commands. These counts do not measure verified command syntax or production safety.

- config · 168
- capture · 17
- inspect · 209
- mixed · 672
- disruptive · 5
- file · 46

The diagnostic quiz contributes 40 additional multiple-choice questions with explanations.

The Academy role deck adds 100 predicted prompts and the timed interviews add 31 opening briefs. Their four incident rounds reuse case material and are excluded from question totals. Across all banks 1357 of 1357 prompts have distinct normalized text. Semantic overlap is possible. The 30 PAN assignments and 12 weekly exercises are tracked separately.

A conservative command-pattern check finds 81 new first blocks with identifiable CLI configuration lines. This is a lower bound, not a syntax or execution test. Remaining first blocks include GUI procedures, worksheets and scripts. The incident modules pair exercises with verification. The 5 ENCOR trace exercises and 6 scored evidence reviews are counted separately from embedded interview questions. A like-for-like executable CLI count is unavailable for legacy mixed blocks.

Matched topic IDs: ipv6-ptb, ra-forwarding, ecmp-hash-skew, frr-ebgp-policy, frr-aggregate, frr-next-hop, frr-community, frr-ospf-stub, frr-ospf-drain, linux-source-policy, linux-vrf-isolation, linux-vlan-parent, linux-bridge-vlan, linux-vxlan, linux-bond, linux-blackhole, linux-rpf, linux-mtu-route, cisco-ipv6-fhs, cisco-enterprise-arch-intervlan, cisco-iosxe-qos-mqc, cisco-c9800-ha-rrm, cisco-aci-multipod-l3out, cisco-pbr-fhrp-nsf-sso, cisco-trustsec-sxp-sgacl, c9300-lacp-rehearsal, c9300-edge-boundary, c9300-dhcp-boundary, c9300-dai-static-cell, c9300-mst-boundary, c9300-root-contract, c9300-loopguard-evidence, ios-hsrp-tracking, c9300-ospf-passive, c9300-ospf-maintenance, cat-udld, cat-ipsg, cat-poe, xe-isis-level, nxos-msite, cat-ra-trust, cat-ssm-source, cat-vrf-handoff, cat-bgp-export, aruba-cisco-migration-playbook, aruba-central-groups-templates, cx6200-ap-trunk, cx6200-lldp-audit, cx-vsx-downlink, cx-vsx-peer-health, cx-checkpoint, cx-relay-scope, cx-lacp-partner, forti-ot-iec62443-nis2, fg-fgcp-udp, ft-trial, ft-admin, ft-relay, ft-clock, ftw-zones, jn-isis-net, jn-ldp-path, jn-filter-range, jn-passive-edge, jn-rpm-source, jn-count-terms, jn-31-underlay, jn-re-sync, eos-minlinks, eos-mirror-direction, eos-sflow-bias, eos-root-boundary, eos-bgp-route-budget, eos-preboot, eos-default-contract, exos-jumbo-path, aws-nat-return, aws-tgw-separation, azure-nva-asymmetry, gcp-tagged-route, gcp-dns-shadow.

## Reference coverage

Distinct new topic reference URLs after removing section anchors: 425. Review status refers to document access during authoring. It does not certify every command, software version or linked page. Baseline sources were not reverified.

### Opened primary source (239)

- <https://arubanetworking.hpe.com/techdocs/AOS-CX/10.13/HTML/fundamentals_6200/Content/Chp_IfaceCfg/Iface_cmds/sho-int-tra-10.htm>
- <https://arubanetworking.hpe.com/techdocs/AOS-CX/10.13/HTML/link_aggregation/Content/Chp_LAG/LACP_LAG_cmds/sho-lac-int-10.htm>
- <https://arubanetworking.hpe.com/techdocs/AOS-CX/10.13/HTML/security_6200-6300-6400/Content/Chp_Port_acc/Port_acc_gen_cmds/sho-por-acc-cli-det-fl-ml-pl-10.htm>
- <https://arubanetworking.hpe.com/techdocs/AOS-CX/10.13/PDF/fundamentals_6200.pdf>
- <https://arubanetworking.hpe.com/techdocs/AOS-CX/10.13/PDF/monitoring_6200.pdf>
- <https://arubanetworking.hpe.com/techdocs/AirWave/8304/AirWave_8.3.0_Helpdesk_Guide.pdf>
- <https://arubanetworking.hpe.com/techdocs/ArubaOS/oxygen/AOS-8%20Command%20Line%20Interface%20Guide/s/show-configuration.html>
- <https://arubanetworking.hpe.com/techdocs/CLI-Bank/Content/aos8/sh-ap-pwrmgmt-stat.htm>
- <https://arubanetworking.hpe.com/techdocs/ClearPass/6.10/PolicyManager/Content/CPPM_UserGuide/identity/ConfiguringRoleMapping.html>
- <https://arubanetworking.hpe.com/techdocs/ClearPass/6.11/PolicyManager/Content/CPPM_UserGuide/Monitoring/session_details.htm>
- <https://arubanetworking.hpe.com/techdocs/aos/aos10/design/forwarding/>
- <https://arubanetworking.hpe.com/techdocs/aos/aos10/design/gw-clusters/roles/>
- <https://arubanetworking.hpe.com/techdocs/aos/aos10/services/airgroup/architecture/>
- <https://arubanetworking.hpe.com/techdocs/central/latest/content/aos10x/cfg/aps/conf_wlan_ssid.htm?TocPath=Home%7CConfiguring+APs+in+ArubaOS+10%7CConfiguring+WLAN+Properties+on+APs%7C_____3>
- <https://arubanetworking.hpe.com/techdocs/central/latest/content/nms/clients/wireless-live-events.htm?TocPath=Home%7CClients%7CWireless+Client+Details%7C_____2>
- <https://developer.hashicorp.com/terraform/cli/commands/plan>
- <https://developer.hashicorp.com/terraform/cli/commands/validate>
- <https://docs.ansible.com/ansible/latest/collections/ansible/builtin/assert_module.html>
- <https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_checkmode.html>
- <https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-forwarding-outbound-queries-configuring.html>
- <https://docs.aws.amazon.com/directconnect/latest/UserGuide/resiliency_toolkit.html>
- <https://docs.aws.amazon.com/en_en/elasticloadbalancing/latest/application/edit-target-group-attributes.html>
- <https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html>
- <https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html>
- <https://docs.aws.amazon.com/vpc/latest/tgw/tgw-route-tables.html>
- <https://docs.aws.amazon.com/vpc/latest/userguide/custom-network-acl.html>
- <https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-working-with.html>
- <https://docs.aws.amazon.com/vpc/latest/userguide/route-table-options.html>
- <https://docs.aws.amazon.com/vpn/latest/s2svpn/VPNTunnels.html>
- <https://docs.cloud.google.com/dns/docs/zones/zones-overview>
- <https://docs.cloud.google.com/firewall/docs/firewalls?hl=en>
- <https://docs.cloud.google.com/load-balancing/docs/proxy-only-subnets>
- <https://docs.cloud.google.com/nat/docs/troubleshooting>
- <https://docs.cloud.google.com/network-connectivity/docs/interconnect/tutorials/dedicated-creating-9999-availability>
- <https://docs.cloud.google.com/network-connectivity/docs/router/how-to/create-network-set-modes>
- <https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/topologies>
- <https://docs.cloud.google.com/vpc/docs/configure-private-service-connect-services>
- <https://docs.cloud.google.com/vpc/docs/configure-private-services-access?hl=en>
- <https://docs.cloud.google.com/vpc/docs/routes>
- <https://docs.frrouting.org/en/stable-10.2/bgp.html>
- <https://docs.frrouting.org/en/stable-10.2/ospfd.html>
- <https://docs.kernel.org/networking/bonding.html>
- <https://docs.kernel.org/networking/ip-sysctl.html>
- <https://docs.kernel.org/networking/vrf.html>
- <https://docs.kernel.org/networking/vxlan.html>
- <https://docs.paloaltonetworks.com/advanced-threat-prevention/administration/configure-threat-prevention/create-threat-exceptions>
- <https://docs.paloaltonetworks.com/advanced-wildfire/administration/monitor-wildfire-activity/configure-wildfire-submissions-log-settings/enable-logging-for-benign-and-grayware-samples>
- <https://docs.paloaltonetworks.com/dns-security/administration/monitor-dns-security/view-dns-security-logs>
- <https://docs.paloaltonetworks.com/globalprotect/administration/get-started/enable-ssl-between-globalprotect-components/globalprotect-certificate-best-practices>
- <https://docs.paloaltonetworks.com/globalprotect/administration/globalprotect-user-authentication/set-up-client-certificate-authentication>
- <https://docs.paloaltonetworks.com/network-security/decryption/administration/decryption-exclusions>
- <https://docs.paloaltonetworks.com/network-security/decryption/administration/monitoring-decryption/decryption-monitoring-tools>
- <https://docs.paloaltonetworks.com/network-security/ipsec-vpn/administration/set-up-tunnel-monitoring/define-a-tunnel-monitoring-profile>
- <https://docs.paloaltonetworks.com/network-security/ipsec-vpn/administration/troubleshooting>
- <https://docs.paloaltonetworks.com/network-security/security-policy/administration/objects/external-dynamic-lists>
- <https://docs.paloaltonetworks.com/network-security/security-policy/administration/policy-based-forwarding>
- <https://docs.paloaltonetworks.com/network-security/security-policy/administration/security-profiles/security-profile-groups>
- <https://docs.paloaltonetworks.com/ngfw/administration/app-id/application-default>
- <https://docs.paloaltonetworks.com/ngfw/administration/app-id/security-policy-rule-optimization>
- <https://docs.paloaltonetworks.com/ngfw/administration/authentication/pre-logon-followed-by-saml-authentication>
- <https://docs.paloaltonetworks.com/ngfw/administration/firewall-administration/launch-the-web-interface/commit-validate-and-preview-firewall-configuration-changes>
- <https://docs.paloaltonetworks.com/ngfw/administration/high-availability/ha-links-and-backup-links>
- <https://docs.paloaltonetworks.com/ngfw/administration/high-availability/set-up-activepassive-ha/define-ha-failover-conditions/define-ha-failover-conditions-pan-os>
- <https://docs.paloaltonetworks.com/ngfw/administration/zone-protection-and-dos-protection/zone-defense/take-baseline-cps-measurements-for-setting-flood-thresholds>
- <https://docs.paloaltonetworks.com/ngfw/api/pan-os-xml-api-request-types-and-actions/asynchronous-and-synchronous-requests-to-the-pan-os-xml-api>
- <https://docs.paloaltonetworks.com/ngfw/help/10-1/globalprotect/network-globalprotect-portals/globalprotect-portals-agent-configuration-tab/globalprotect-portals-agent-internal-tab>
- <https://docs.paloaltonetworks.com/ngfw/help/10-2/objects/objects-security-profiles-url-filtering/url-filtering-categories>
- <https://docs.paloaltonetworks.com/ngfw/help/11-1/globalprotect/network-globalprotect-gateways/globalprotect-gateways-agent-tab/client-settings-tab>
- <https://docs.paloaltonetworks.com/ngfw/help/11-1/policies/policies-decryption>
- <https://docs.paloaltonetworks.com/ngfw/help/11-2/objects/move-clone-override-or-revert-objects/override-or-revert-an-object>
- <https://docs.paloaltonetworks.com/ngfw/help/12-1/device/device-software>
- <https://docs.paloaltonetworks.com/ngfw/help/12-1/monitor/monitor-packet-capture/building-blocks-for-a-custom-packet-capture>
- <https://docs.paloaltonetworks.com/ngfw/networking/advanced-routing>
- <https://docs.paloaltonetworks.com/ngfw/networking/nat/nat-policy-rules>
- <https://docs.paloaltonetworks.com/ngfw/networking/ospf/configure-ospf-graceful-restart>
- <https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-admin/certificate-management>
- <https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-admin/monitoring/configure-log-forwarding>
- <https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-admin/user-id>
- <https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-networking-admin/bgp>
- <https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-networking-admin/configure-interfaces>
- <https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-networking-admin/dhcp>
- <https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-networking-admin/dns>
- <https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-networking-admin/ospf>
- <https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-upgrade/upgrade-pan-os/upgrade-the-firewall-pan-os/upgrade-an-ha-firewall-pair>
- <https://docs.paloaltonetworks.com/panorama/administration/administer-panorama/preview-validate-or-commit-configuration-changes>
- <https://docs.paloaltonetworks.com/panorama/administration/manage-firewalls/manage-device-groups/manage-the-rule-hierarchy>
- <https://docs.paloaltonetworks.com/panorama/administration/manage-firewalls/manage-templates-and-template-stacks/configure-a-template-stack>
- <https://docs.paloaltonetworks.com/panorama/administration/manage-firewalls/transition-a-firewall-to-panorama-management/migrate-a-firewall-to-panorama-management>
- <https://docs.python.org/3/library/collections.html>
- <https://docs.python.org/3/library/concurrent.futures.html>
- <https://docs.python.org/3/library/contextlib.html>
- <https://docs.python.org/3/library/csv.html>
- <https://docs.python.org/3/library/datetime.html>
- <https://docs.python.org/3/library/decimal.html>
- <https://docs.python.org/3/library/difflib.html>
- <https://docs.python.org/3/library/enum.html>
- <https://docs.python.org/3/library/fnmatch.html>
- <https://docs.python.org/3/library/graphlib.html>
- <https://docs.python.org/3/library/hashlib.html>
- <https://docs.python.org/3/library/ipaddress.html>
- <https://docs.python.org/3/library/itertools.html>
- <https://docs.python.org/3/library/json.html>
- <https://docs.python.org/3/library/re.html>
- <https://docs.python.org/3/library/sqlite3.html>
- <https://docs.python.org/3/library/statistics.html>
- <https://docs.python.org/3/library/string.html>
- <https://docs.python.org/3/library/unittest.mock.html>
- <https://docs.python.org/3/library/uuid.html>
- <https://docs.python.org/3/library/xml.etree.elementtree.html>
- <https://docs.tia.siemens.cloud/r/en-us/v20/configuring-scalance-x/w/m/configuring-scalance-x/useful-information/redundancy-mode/mrp/configuration-in-step-7?contentId=YuVzDzq1mvy9rjcsMJHwMQ>
- <https://docs.tia.siemens.cloud/r/simatic_s7_1500_et_200mp_manual_collection_eses_21/device-specific-information/interface-modules/interface-module-im-155-5-mf-hf-6es7155-5mu00-0cn0/profinet-io/profinet-io-functions/device-replacement-with-topology-configuration>
- <https://documentation.extremenetworks.com/ExtremeCloud%20IQ%20Classic%20v25.9.0%20User%20Guide/ExtremeCloud_IQ/XIQ_User_Guide/topics/configure_channel_selection.shtml>
- <https://documentation.extremenetworks.com/FABRICENGINE/SW/88/FabricEngineUserGuide/GUID-B4024197-F16E-4F04-A7A1-D0816258A4D8.shtml>
- <https://documentation.extremenetworks.com/FABRICENGINE/SW/89/FabricEngineUserGuide/GUID-9CEFD4CF-9B51-4632-B924-FA2994A1BB6D.shtml>
- <https://documentation.extremenetworks.com/Fabric%20Engine%20v9.2%20Command%20References/Switch_Operating_Systems/VOSS_and_Fabric_Engine/fabric_engine_cli_commands_reference/User_EXEC/show_fa_assignment.shtml>
- <https://documentation.extremenetworks.com/Fabric%20Engine%20v9.4%20Command%20References/Switch_Operating_Systems/VOSS_and_Fabric_Engine/fabric_engine_cli_commands_reference/User_EXEC/show_isis_spbm_ip_unicast_fib.shtml>
- <https://documentation.extremenetworks.com/Fabric%20Engine%20v9.4%20Command%20References/Switch_Operating_Systems/VOSS_and_Fabric_Engine/fabric_engine_cli_commands_reference/User_EXEC/show_isis_spbm_multicast_fib.shtml>
- <https://documentation.extremenetworks.com/Fabric%20Engine%20v9.4%20Command%20References/Switch_Operating_Systems/VOSS_and_Fabric_Engine/fabric_engine_cli_commands_reference/User_EXEC/show_isis_spbm_unicast_fib.shtml>
- <https://documentation.extremenetworks.com/Fabric%20Engine%20v9.4%20Command%20References/Switch_Operating_Systems/VOSS_and_Fabric_Engine/fabric_engine_cli_commands_reference/User_EXEC/show_vlan_i_sid.shtml>
- <https://documentation.extremenetworks.com/XIQ/user_guide/GUID-6815F908-B51D-46F5-8789-77766CBDC095.shtml>
- <https://documentation.extremenetworks.com/exos_31.5/GUID-15FD4E87-34A3-46B1-B146-2B327BD5514C.shtml>
- <https://documentation.extremenetworks.com/exos_31.5/GUID-B2707AF4-BF7B-4A69-AECF-D4521B22D4C6.shtml>
- <https://documentation.extremenetworks.com/exos_commands_30.7/GUID-FC841A78-4CBF-4C61-B12A-D978D19870C8.shtml>
- <https://documentation.extremenetworks.com/exos_commands_31.2/GUID-94CC1765-B44C-4CD8-A694-0EC23F563F28.shtml>
- <https://documentation.extremenetworks.com/exos_commands_31.3/GUID-53675F50-3059-4670-B833-FE9A964C92C6.shtml>
- <https://documentation.extremenetworks.com/exos_commands_32.4/GUID-3CCF5677-8764-4721-8774-3614C6D1F847.shtml>
- <https://documentation.extremenetworks.com/exos_commands_32.5/GUID-3C202437-336B-469A-93BA-34277870A7AA.shtml>
- <https://documentation.extremenetworks.com/exos_commands_32.5/GUID-92BE3B9F-B4CF-4E87-91BC-DEDA67897D3C.shtml>
- <https://documentation.extremenetworks.com/exos_commands_32.7.1/GUID-AC34764D-8E5F-4D8F-BC11-D851017C01EC.shtml>
- <https://documentation.meraki.com/SASE_and_SD-WAN/MX/Design_and_Configure/Deployment_Guides/MX_Warm_Spare_-_High_Availability_Pair>
- <https://documentation.meraki.com/SASE_and_SD-WAN/MX/Troubleshooting_and_Support/Troubleshooting/Site-to-Site_VPN_Troubleshooting>
- <https://help.zscaler.com/downloads/zia/reference-architecture/tlsssl-inspection-zscaler-internet-access/TLS-SSL-Inspection-with-Zscaler-Internet-Access.pdf>
- <https://learn.microsoft.com/azure/virtual-network/diagnose-network-traffic-filter-problem>
- <https://learn.microsoft.com/azure/virtual-wan/how-to-routing-policies>
- <https://learn.microsoft.com/azure/vpn-gateway/about-active-active-gateways>
- <https://learn.microsoft.com/en-us/azure/application-gateway/application-gateway-backend-health-troubleshooting>
- <https://learn.microsoft.com/en-us/azure/dns/private-resolver-endpoints-rulesets>
- <https://learn.microsoft.com/en-us/azure/expressroute/designing-for-high-availability-with-expressroute>
- <https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-custom-probe-overview>
- <https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-dns>
- <https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview>
- <https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-different-region>
- <https://man7.org/linux/man-pages/man8/bridge.8.html>
- <https://man7.org/linux/man-pages/man8/ip-link.8.html>
- <https://man7.org/linux/man-pages/man8/ip-neighbour.8.html>
- <https://man7.org/linux/man-pages/man8/ip-route.8.html>
- <https://man7.org/linux/man-pages/man8/ip-rule.8.html>
- <https://man7.org/linux/man-pages/man8/ss.8.html>
- <https://man7.org/linux/man-pages/man8/tc-fq_codel.8.html>
- <https://man7.org/linux/man-pages/man8/tc-netem.8.html>
- <https://man7.org/linux/man-pages/man8/tc-tbf.8.html>
- <https://netbox.readthedocs.io/en/stable/integrations/rest-api/>
- <https://netbox.readthedocs.io/en/stable/reference/filtering/>
- <https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf>
- <https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_Installation_and_Upgrade_Guide/CP_R82_Installation_and_Upgrade_Guide.pdf>
- <https://techdocs.f5.com/kb/en-us/products/big-ip_ltm/manuals/product/ltm-concepts-11-5-1/11.html>
- <https://techdocs.f5.com/kb/en-us/products/big-ip_ltm/manuals/product/ltm-concepts-11-5-1/17.html>
- <https://techdocs.f5.com/kb/en-us/products/big-ip_ltm/manuals/product/ltm-profiles-reference-13-0-0/6.html>
- <https://www.arista.com/assets/data/docs/Manuals/EOS-4.17.2F-Manual.pdf>
- <https://www.arista.com/en/um-eos/eos-data-transfer>
- <https://www.arista.com/en/um-eos/eos-ethernet-ports>
- <https://www.arista.com/en/um-eos/eos-evpn-and-vcs-commands>
- <https://www.arista.com/en/um-eos/eos-ipv4>
- <https://www.arista.com/en/um-eos/eos-latency-analyzer-lanz>
- <https://www.arista.com/en/um-eos/eos-sflow>
- <https://www.arista.com/en/um-eos/eos-spanning-tree-protocol>
- <https://www.arista.com/en/um-eos/eos-vxlan-commands>
- <https://www.arubanetworks.com/techdocs/AOS-CX/10.13/PDF/l2_bridging_4100i-6000-6100-6200.pdf>
- <https://www.arubanetworks.com/techdocs/AOS-CX/10.13/PDF/monitoring_6200.pdf>
- <https://www.arubanetworks.com/techdocs/AOS-CX/10.13/PDF/vsx.pdf>
- <https://www.cisco.com/c/en/us/customer-success/cisco-catalyst-sd-wan/getting-started-guide/define-central-control-policies-and-data-policies-on-vsmart--vsm.html>
- <https://www.cisco.com/c/en/us/products/collateral/networking/cloud-networking/application-centric-infrastructure/contract-guide.html>
- <https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/218046-troubleshoot-aci-external-forwarding.html>
- <https://www.cisco.com/c/en/us/support/docs/ip/hot-standby-router-protocol-hsrp/13780-6.html>
- <https://www.cisco.com/c/en/us/support/docs/security/identity-services-engine/214975-configure-eap-tls-authentication-with-is.html>
- <https://www.cisco.com/c/en/us/support/docs/security/secure-firewall-management-center/221985-configure-hairpin-with-firepower-managem.html>
- <https://www.cisco.com/c/en/us/support/docs/technical-details/222179-understand-arp-flooding-and-arp-gleaning.html>
- <https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/218396-troubleshoot-catalyst-9800-ap-join-or-di.html>
- <https://www.cisco.com/c/en/us/td/docs/IIOT/switches/ie3x00/config/sys-mgmt/sys-mgmt-ie3x00/g_configuring-precision-time-protocol/ptp-config-guidelines.html>
- <https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/103x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-103x/m_configuring_multisite_93x.html>
- <https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_eigrp/configuration/xe-16/ire-xe-16-book/ire-eigrp-stub-rtg.html>
- <https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/netconf_protocol.html>
- <https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_ire-enhanced-igrp.html>
- <https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/network-services/network-services/m_fhrp-vrrpv3-xe.html>
- <https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/segment-routing/segment-routing-guide/m_seg-routing-isis.html>
- <https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/routing/routing-configuration-guide/route-leaking-between-vpns-ref/configure-route-leaking.html>
- <https://www.cisco.com/c/en/us/td/docs/security/ise/3-2/admin_guide/b_ise_admin_3_2/b_ISE_admin_32_integration.html>
- <https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3/b_ISE_admin_33_guest.html>
- <https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/730/management-center-admin-73/events-connection-logging.html>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/lyr2-fwd/cdp-lldp-mac-udld/cdp-lldp-mac-udld-configuration-guide/c-configure-udld.html>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/lyr3-fwd/isis/is-is-configuration-guide/is-is.html>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/mpls/mpls-configuration-guide/mpls-layer-3-vpn.html>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/sec-crypto/fhs-sisf/fhs-and-sisf-configuration-guide/ip-source-guard.html>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/ip/b_1712_ip_9300_cg/configuring_dhcp.html>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/ip_mcast_rtng/b_1712_ip_mcast_rtng_9300_cg.pdf>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/lyr2/b_1712_lyr2_9300_cg.pdf>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/rtng/b_1712_rtng_9300_cg.pdf>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/sec/b_1712_sec_9300_cg/configuring_dynamic_arp_inspection.pdf>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/stck_mgr_ha/b_1712_stck_mgr_ha_9300_cg.pdf>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/release_notes/ol-17-12-9300/upgrading_the_switch_software.html>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-17/configuration_guide/int_hw/b_1717_int_and_hw_9300_cg/configuring_poe.html>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/cisco_ie3X00/software/17_4/b_redundancy_17-4_iot_switch_cg/m_hsr_iosxe_iotswitch.html>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/cisco_ie3X00/software/17_4/b_redundancy_17-4_iot_switch_cg/m_prp_17-4.html>
- <https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-10/config-guide/b_wl_17_10_cg/m_dfs_ewlc.html>
- <https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-2/config-guide/b_wl_17_2_cg/high_availability.pdf>
- <https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/config-guide/New-Configuration-Model/b_catalyst-9800-configuration-model.pdf>
- <https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html>
- <https://www.isa.org/documents/d/isa-public/white-paper-iiot-system-implementation-and-certification-based-on-isa-iec-62443>
- <https://www.juniper.net/documentation/us/en/software/junos/bgp/topics/topic-map/troubleshooting-bgp-sessions.html>
- <https://www.juniper.net/documentation/us/en/software/junos/chassis/topics/topic-map/chassis-guide-tm-error-handling-alarms.html>
- <https://www.juniper.net/documentation/us/en/software/junos/cli-reference/topics/ref/command/show-dhcp-relay-binding.html>
- <https://www.juniper.net/documentation/us/en/software/junos/cli-reference/topics/ref/command/show-ethernet-switching-interfaces-qfx-series.html>
- <https://www.juniper.net/documentation/us/en/software/junos/cli-reference/topics/ref/command/show-lacp-interfaces.html>
- <https://www.juniper.net/documentation/us/en/software/junos/cli-reference/topics/ref/command/show-mpls-lsp.html>
- <https://www.juniper.net/documentation/us/en/software/junos/cli-reference/topics/ref/command/show-ospf-database.html>
- <https://www.juniper.net/documentation/us/en/software/junos/cli-reference/topics/ref/command/show-route-damping.html>
- <https://www.juniper.net/documentation/us/en/software/junos/cli-reference/topics/ref/command/show-route-forwarding-table.html>
- <https://www.juniper.net/documentation/us/en/software/junos/cli-reference/topics/ref/command/show-security-flow-session.html>
- <https://www.juniper.net/documentation/us/en/software/junos/cli-reference/topics/ref/command/show-security-policies-hit-count.html>
- <https://www.juniper.net/documentation/us/en/software/junos/cli-reference/topics/ref/command/show-services-rpm-probe-results.html>
- <https://www.juniper.net/documentation/us/en/software/junos/cli-reference/topics/ref/statement/prefix-segment-edit-policy-options-policy-statement-policy-name-then.html>
- <https://www.juniper.net/documentation/us/en/software/junos/cli/topics/topic-map/synchronising-routing-engines.html>
- <https://www.juniper.net/documentation/us/en/software/junos/evpn/topics/concept/evpn-route-type5-understanding.html>
- <https://www.juniper.net/documentation/us/en/software/junos/evpn/topics/task/configuring-mac-mobility-settings.html>
- <https://www.juniper.net/documentation/us/en/software/junos/evpn/topics/topic-map/evpn-mh-df-election.html>
- <https://www.juniper.net/documentation/us/en/software/junos/is-is/topics/concept/isis-configuring-understanding.html>
- <https://www.juniper.net/documentation/us/en/software/junos/ospf/topics/topic-map/configuring-ospf-interfaces.html>
- <https://www.juniper.net/documentation/us/en/software/junos/routing-policy/topics/concept/firewall-filter-stateless-guidelines-for-configuring.html>
- <https://www.juniper.net/documentation/us/en/software/junos/routing-policy/topics/concept/routing-policy-security-route-based-match-condition-understanding.html>
- <https://www.juniper.net/documentation/us/en/software/junos/security-services/topics/topic-map/understanding_and_using_persistent_mac_learning.html>
- <https://www.rfc-editor.org/rfc/rfc2131>
- <https://www.rfc-editor.org/rfc/rfc2308>
- <https://www.rfc-editor.org/rfc/rfc2992>
- <https://www.rfc-editor.org/rfc/rfc3021.html>
- <https://www.rfc-editor.org/rfc/rfc4456.html>
- <https://www.rfc-editor.org/rfc/rfc4861>
- <https://www.rfc-editor.org/rfc/rfc6241.html>
- <https://www.rfc-editor.org/rfc/rfc8040.html>
- <https://www.rfc-editor.org/rfc/rfc8201>

### Pending review (36)

- <https://arubanetworking.hpe.com/techdocs/AOS-CX/10.13/HTML/security/Content/Chp_Port_Acc/dur.htm>
- <https://arubanetworking.hpe.com/techdocs/ClearPass/6.12/PolicyManager/Content/CPPM_UserGuide/Admin/Cluster_HighAvailability.htm>
- <https://arubanetworking.hpe.com/techdocs/ClearPass/6.12/PolicyManager/Content/CPPM_UserGuide/Enforce/Enf_Dur.htm>
- <https://arubanetworking.hpe.com/techdocs/ClearPass/6.12/PolicyManager/Content/CPPM_UserGuide/OnGuard/OnGuard_Overview.htm>
- <https://arubanetworking.hpe.com/techdocs/central/latest/content/aos10x/aos10x-overview/aos10-arch.htm>
- <https://arubanetworking.hpe.com/techdocs/central/latest/content/aos10x/aos10x-overview/aos10-bridgemode.htm>
- <https://arubanetworking.hpe.com/techdocs/central/latest/content/nms/groups/managing-groups.htm>
- <https://arubanetworking.hpe.com/techdocs/central/latest/content/switches/aos-cx/cfg-template/cfg-switches-template.htm>
- <https://docs.paloaltonetworks.com/expedition>
- <https://docs.paloaltonetworks.com/globalprotect/10-1/globalprotect-admin/authentication/set-up-external-authentication/set-up-saml-authentication>
- <https://docs.paloaltonetworks.com/globalprotect/10-1/globalprotect-admin/host-information/configure-hip-based-policy-enforcement>
- <https://docs.paloaltonetworks.com/ngfw/administration/zone-protection-and-dos-protection/zone-defense/packet-buffer-protection>
- <https://docs.paloaltonetworks.com/pan-os/11-2/pan-os-cli-quick-start/use-the-cli/monitor-system-resources>
- <https://docs.paloaltonetworks.com/pan-os/11-2/pan-os-upgrade>
- <https://docs.paloaltonetworks.com/prisma-access/administration/prisma-access-overview>
- <https://docs.paloaltonetworks.com/strata-cloud-manager>
- <https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9200-series-switches/nb-06-cat9200-ser-data-sheet-cte-en.html>
- <https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9400-series-switches/nb-06-cat9400-architecture-cte-en.html>
- <https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9600-series-switches/nb-06-cat9600-architecture-cte-en.html>
- <https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-737855.html>
- <https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-management/catalyst-center/pnp-solution-guide/b_cisco_catalyst_center_pnp_solution_guide.html>
- <https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-management/catalyst-center/user-guide/release-2-3-7/b_cisco_catalyst_center_user_guide_2_3_7_x.html>
- <https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-60x.html>
- <https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/appqoe/ios-xe-17/appqoe-book-xe/appqoe.html>
- <https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/security/ios-xe-17/security-book-xe/zone-based-firewall.html>
- <https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_34/b_ISE_admin_34_trustsec.html>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/command_reference/b_1712_9300_cr.pdf>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/mpls/b_1712_mpls_9300_cg.pdf>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/sec/b_1712_sec_9300_cg/configuring_ipv6_first_hop_security.html>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_cisco_trustsec.html>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ipv6_first_hop_security.html>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/26-x/configuration_guide/sec/b_26x_sec_9300_cg/configuring_control_plane_policing/r_monitoring_copp.html>
- <https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-15/config-guide/b_wl_17_15_cg/high-availability.html>
- <https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-15/config-guide/b_wl_17_15_cg/software-upgrade.html>
- <https://www.rfc-editor.org/info/rfc8212/>
- <https://www.rfc-editor.org/rfc/rfc4607.html>

### Indexed excerpt only (20)

- <https://arubanetworking.hpe.com/techdocs/AOS-CX/10.13/PDF/cli_6200.pdf>
- <https://docs.fortinet.com/document/fortigate/7.4.0/administration-guide/256748>
- <https://docs.fortinet.com/document/fortigate/7.4.1/administration-guide/044240/ipsec-related-diagnose-commands>
- <https://docs.fortinet.com/document/fortigate/7.4.10/administration-guide/399023/rest-api-administrator>
- <https://docs.fortinet.com/document/fortigate/7.4.10/administration-guide/926361/diagnosing-npu-based-interfaces>
- <https://docs.fortinet.com/document/fortigate/7.4.10/administration-guide/955521/session-pickup>
- <https://docs.fortinet.com/document/fortigate/7.4.4/administration-guide/535228/route-maps>
- <https://docs.fortinet.com/document/fortigate/7.6.1/administration-guide/421028/central-snat>
- <https://docs.fortinet.com/document/fortigate/7.6.2/administration-guide/597696/vdom-overview>
- <https://docs.fortinet.com/document/fortigate/7.6.6/administration-guide/443514/configuring-vips>
- <https://docs.fortinet.com/document/fortimanager/7.6.0/best-practices/51427/configuration-management>
- <https://docs.fortinet.com/document/fortimanager/7.6.3/administration-guide/54616/adom-revisions>
- <https://docs.fortinet.com/document/fortimanager/7.6.4/administration-guide/233813/workspace>
- <https://docs.fortinet.com/document/fortimanager/7.6.6/administration-guide/267078/per-device-and-per-platform-dynamic-mapping>
- <https://docs.fortinet.com/document/fortimanager/7.6.6/administration-guide/383449/install-device-settings-only>
- <https://docs.fortinet.com/document/fortimanager/7.6.6/administration-guide/804314/viewing-configuration-status>
- <https://documentation.extremenetworks.com/exos_commands_31.2/GUID-24F46AC6-481D-4551-BC95-76417D556A68.shtml>
- <https://help.zscaler.com/zpa/about-connector-groups>
- <https://www.arista.com/assets/data/pdf/user-manual/EOS-User-Manual.pdf>
- <https://www.juniper.net/documentation/en_US/day-one-books/MPLS_UR.pdf>

### HTTP 200 during Fortinet review (90)

- <https://community.fortinet.com/fortianalyzer-6/technical-tip-api-calls-to-search-logs-from-analytics-database-logview-in-fortianalyzer-188625>
- <https://community.fortinet.com/fortigate-3/ip-packet-fragmentation-over-ipsec-tunnel-interface-explained-140303>
- <https://community.fortinet.com/fortigate-3/recommended-release-for-fortios-116639>
- <https://community.fortinet.com/fortimanager-27/technical-tip-how-to-monitor-a-task-via-the-fortimanager-api-221152>
- <https://csrc.nist.gov/pubs/sp/800/82/r3/final>
- <https://docs.ansible.com/projects/ansible/latest/collections/fortinet/fortios/fortios_configuration_fact_module.html>
- <https://docs.fortinet.com/document/fortianalyzer/7.4.0/administration-guide/19991/configuring-log-forwarding>
- <https://docs.fortinet.com/document/fortianalyzer/7.4.5/administration-guide/761825/analytics-and-archive-logs>
- <https://docs.fortinet.com/document/fortianalyzer/7.4.5/administration-guide/885/authorizing-devices>
- <https://docs.fortinet.com/document/fortianalyzer/7.6.4/release-notes/385600>
- <https://docs.fortinet.com/document/fortiap/7.4.0/fortiwifi-and-fortiap-configuration-guide/307228>
- <https://docs.fortinet.com/document/fortiap/7.4.10/fortiwifi-and-fortiap-configuration-guide/233803/wpa3-security>
- <https://docs.fortinet.com/document/fortigate-public-cloud/7.6.0/azure-administration-guide/983245/ha-for-fortigate-vm-on-azure>
- <https://docs.fortinet.com/document/fortigate/6.4.0/new-features/253599/geneve-support-for-aws-gateway-load-balancer-6-4-4>
- <https://docs.fortinet.com/document/fortigate/7.4.0/administration-guide/032293/general-configurations>
- <https://docs.fortinet.com/document/fortigate/7.4.0/administration-guide/062403/fgcp>
- <https://docs.fortinet.com/document/fortigate/7.4.0/administration-guide/11062/amazon-web-services>
- <https://docs.fortinet.com/document/fortigate/7.4.0/administration-guide/22371>
- <https://docs.fortinet.com/document/fortigate/7.4.0/administration-guide/247944/upgrading-fortigates-in-an-ha-cluster>
- <https://docs.fortinet.com/document/fortigate/7.4.0/administration-guide/457149/snmp-v3-users>
- <https://docs.fortinet.com/document/fortigate/7.4.0/administration-guide/584396/performance-sla>
- <https://docs.fortinet.com/document/fortigate/7.4.0/administration-guide/597696/vdom-overview>
- <https://docs.fortinet.com/document/fortigate/7.4.0/administration-guide/604285/phase-2-configuration>
- <https://docs.fortinet.com/document/fortigate/7.4.0/administration-guide/63913/check-ha-sync-status>
- <https://docs.fortinet.com/document/fortigate/7.4.0/administration-guide/954635/virtual-wire-pair>
- <https://docs.fortinet.com/document/fortigate/7.4.0/new-features/838871/operational-technology-security-service-7-4-1>
- <https://docs.fortinet.com/document/fortigate/7.4.0/sd-wan-architecture-for-enterprise/181301/introduction>
- <https://docs.fortinet.com/document/fortigate/7.4.10/administration-guide/637049/advpn-2-0-edge-discovery-and-path-management>
- <https://docs.fortinet.com/document/fortigate/7.4.2/administration-guide/342836>
- <https://docs.fortinet.com/document/fortigate/7.4.2/administration-guide/668583/fgsp>
- <https://docs.fortinet.com/document/fortigate/7.4.4/administration-guide/942095/sd-wan-members-and-zones>
- <https://docs.fortinet.com/document/fortigate/7.4.6/administration-guide/317358/inter-vdom-routing-configuration-example-partial-mesh-vdoms>
- <https://docs.fortinet.com/document/fortigate/7.4.7/administration-guide/216765/implicit-rule>
- <https://docs.fortinet.com/document/fortigate/7.4.8/administration-guide/790613/phase-1-configuration>
- <https://docs.fortinet.com/document/fortigate/7.6.0/administration-guide/152469/checking-cpu-and-memory-resources>
- <https://docs.fortinet.com/document/fortigate/7.6.0/administration-guide/25967/equal-cost-multi-path>
- <https://docs.fortinet.com/document/fortigate/7.6.0/administration-guide/363127/local-in-policy>
- <https://docs.fortinet.com/document/fortigate/7.6.0/administration-guide/519904/advpn-2-0>
- <https://docs.fortinet.com/document/fortigate/7.6.0/administration-guide/656084/firewall-policy>
- <https://docs.fortinet.com/document/fortigate/7.6.0/administration-guide/84878>
- <https://docs.fortinet.com/document/fortigate/7.6.0/administration-guide/900885>
- <https://docs.fortinet.com/document/fortigate/7.6.0/best-practices/133704/registration>
- <https://docs.fortinet.com/document/fortigate/7.6.0/new-features/769882/custom-port-ranges-for-pba-and-fpr-ip-pools>
- <https://docs.fortinet.com/document/fortigate/7.6.0/parallel-path-processing-life-of-a-packet/364543/parallel-path-processing>
- <https://docs.fortinet.com/document/fortigate/7.6.1/administration-guide/144044/policy-routes>
- <https://docs.fortinet.com/document/fortigate/7.6.2/administration-guide/3583/prefix-lists>
- <https://docs.fortinet.com/document/fortigate/7.6.3/administration-guide/122078/deep-inspection>
- <https://docs.fortinet.com/document/fortigate/7.6.3/administration-guide/194558/conserve-mode>
- <https://docs.fortinet.com/document/fortigate/7.6.3/fortios-release-notes/173430/ssl-vpn-tunnel-mode-no-longer-supported>
- <https://docs.fortinet.com/document/fortigate/7.6.4/administration-guide/14906/administrator-account-options>
- <https://docs.fortinet.com/document/fortigate/7.6.4/administration-guide/313152/out-of-band-management-with-reserved-management-interfaces>
- <https://docs.fortinet.com/document/fortigate/7.6.4/administration-guide/441460/permanent-trial-mode-for-fortigate-vm>
- <https://docs.fortinet.com/document/fortigate/7.6.4/administration-guide/567758/aggregation-and-redundancy>
- <https://docs.fortinet.com/document/fortigate/7.6.4/administration-guide/597174/community-lists>
- <https://docs.fortinet.com/document/fortigate/7.6.4/administration-guide/680955/security-profiles>
- <https://docs.fortinet.com/document/fortigate/7.6.4/administration-guide/702257/configuration-backups-and-reset>
- <https://docs.fortinet.com/document/fortigate/7.6.4/administration-guide/836009/checking-fortios-network-settings>
- <https://docs.fortinet.com/document/fortigate/7.6.4/administration-guide/996846/ha-primary-unit-selection-criteria>
- <https://docs.fortinet.com/document/fortigate/7.6.4/cli-reference/225348970/config-automation-setting>
- <https://docs.fortinet.com/document/fortigate/7.6.4/cli-reference/314783845/config-system-zone>
- <https://docs.fortinet.com/document/fortigate/7.6.4/cli-reference/857448677/config-system-ha>
- <https://docs.fortinet.com/document/fortigate/7.6.4/fortios-release-notes/760203/introduction-and-supported-models>
- <https://docs.fortinet.com/document/fortigate/7.6.5/administration-guide/426761>
- <https://docs.fortinet.com/document/fortigate/7.6.6/administration-guide/143041/dns-session-helpers>
- <https://docs.fortinet.com/document/fortigate/7.6.6/administration-guide/157796/configuring-vip-groups>
- <https://docs.fortinet.com/document/fortigate/7.6.6/administration-guide/240691/ipv6-mac-addresses-and-usage-in-firewall-policies>
- <https://docs.fortinet.com/document/fortigate/7.6.6/administration-guide/576158/configuring-fsso-firewall-authentication>
- <https://docs.fortinet.com/document/fortigate/7.6.6/administration-guide/736522/hairpin-nat>
- <https://docs.fortinet.com/document/fortigate/7.6.6/administration-guide/752950/implementing-vrf>
- <https://docs.fortinet.com/document/fortigate/7.6.6/administration-guide/771813/bfd>
- <https://docs.fortinet.com/document/fortigate/7.6.6/administration-guide/849970/internet-services>
- <https://docs.fortinet.com/document/fortigate/7.6.6/administration-guide/896987/multicast-routing-and-pim-support>
- <https://docs.fortinet.com/document/fortigate/7.6.6/administration-guide/929997/ssl-ssh-inspection>
- <https://docs.fortinet.com/document/fortigate/7.6.7/fortios-release-notes/760203/introduction-and-supported-models>
- <https://docs.fortinet.com/document/fortigate/latest/administration-guide/593267/best-practices>
- <https://docs.fortinet.com/document/fortimanager/7.4.6/administration-guide/419942/sd-wan-templates>
- <https://docs.fortinet.com/document/fortimanager/7.4.9/administration-guide/153046/installing-policy-packages-and-device-settings>
- <https://docs.fortinet.com/document/fortimanager/7.4.9/administration-guide/424502/workflow-mode>
- <https://docs.fortinet.com/document/fortimanager/7.4.9/administration-guide/680244/sequence-of-operations-for-installation-to-managed-devices>
- <https://docs.fortinet.com/document/fortimanager/7.4.9/administration-guide/731405/managing-adoms>
- <https://docs.fortinet.com/document/fortimanager/7.6.4/administration-guide/685996/view-licensing-status>
- <https://docs.fortinet.com/document/fortisase/latest/concept-guide/890870/spa>
- <https://docs.fortinet.com/document/fortiswitch/7.4.0/fortilink-guide/780635/switch-redundancy-with-mclag>
- <https://docs.fortinet.com/document/fortiswitch/7.4.0/fortiswitchos-administration-guide/755567/introduction>
- <https://docs.fortinet.com/document/fortiswitch/7.4.8/fortiswitchos-administration-guide/110300/port-security>
- <https://docs.fortinet.com/product/fortimanager/7.6>
- <https://docs.fortinet.com/sdwan>
- <https://fortiguard.fortinet.com/psirt>
- <https://registry.terraform.io/providers/fortinetdev/fortios/latest/docs/resources/fortios_firewall_address>
- <https://www.rfc-editor.org/rfc/rfc7296>

### HTTP 200 during services review (20)

- <https://docs.infoblox.com/download/attachments/15433773/Infoblox%20NIOS%20WAPI%209.x%20Reference%20Guide.pdf>
- <https://docs.infoblox.com/download/attachments/15433773/Infoblox_NIOS_9.0.x_Documentation.pdf>
- <https://help.zscaler.com/downloads/zia/reference-architecture/traffic-forwarding-zscaler-internet-access/Traffic-Fowarding-in-ZIA-Reference-Architecture.pdf>
- <https://help.zscaler.com/downloads/zia/reference-architecture/user-provisioning-and-authentication-zscaler-services/User-Provisioning-and-Authentication-to-Zscaler-Services-Reference-Architecture.pdf>
- <https://help.zscaler.com/downloads/zpa/reference-architecture/zero-trust-user-to-app-segmentation-zpa/zero-trust-user-to-app-segmentation-with-zpa.pdf>
- <https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_ClusterXL_AdminGuide/CP_R82_ClusterXL_AdminGuide.pdf>
- <https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_Gaia_AdminGuide/CP_R82_Gaia_AdminGuide.pdf>
- <https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_SecurityManagement_AdminGuide/CP_R82_SecurityManagement_AdminGuide.pdf>
- <https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_SitetoSiteVPN_AdminGuide/CP_R82_SitetoSiteVPN_AdminGuide.pdf>
- <https://techdocs.f5.com/content/kb/en-us/products/big-ip_ltm/manuals/product/bigip-system-device-service-clustering-administration-13-1-0/_jcr_content/pdfAttach/download/file.res/BIG-IP_Device_Service_Clustering__Administration.pdf>
- <https://techdocs.f5.com/en-us/bigip-15-0-0/big-ip-dns-load-balancing/global-server-load-balancing.html>
- <https://techdocs.f5.com/kb/en-us/products/big-ip_asm/manuals/product/big-ip-asm-attack-and-bot-signatures-14-1-0/01.html>
- <https://techdocs.f5.com/kb/en-us/products/big-ip_ltm/manuals/product/bigip-system-irules-concepts-11-6-0/2.html>
- <https://techdocs.f5.com/kb/en-us/products/big-ip_ltm/manuals/product/ltm-concepts-11-5-1/6.html>
- <https://techdocs.f5.com/kb/en-us/products/big-ip_ltm/manuals/product/ltm-concepts-11-5-1/8.html>
- <https://www.rfc-editor.org/rfc/rfc1982.html>
- <https://www.rfc-editor.org/rfc/rfc2131.html>
- <https://www.rfc-editor.org/rfc/rfc2136.html>
- <https://www.rfc-editor.org/rfc/rfc2308.html>
- <https://www.rfc-editor.org/rfc/rfc2317.html>

### Opened documentation mirror (3)

- <https://ipam.illinois.edu/wapidoc/index.html>
- <https://ipam.illinois.edu/wapidoc/objects/dhcpfailover.html>
- <https://ipam.illinois.edu/wapidoc/objects/view.html>

### Vendor page accessed through web reader (7)

- <https://www.arista.com/en/um-eos/eos-bidirectional-forwarding-detection?tmpl=component>
- <https://www.arista.com/en/um-eos/eos-border-gateway-protocol-bgp>
- <https://www.arista.com/en/um-eos/eos-igmp-and-igmp-snooping>
- <https://www.arista.com/en/um-eos/eos-layer-1-profiles>
- <https://www.arista.com/en/um-eos/eos-port-channels-and-lacp>
- <https://www.arista.com/en/um-eos/eos-quality-of-service>
- <https://www.arista.com/en/um-eos/eos-transceiver-performance-monitoring?searchword=eos+9+1+overview>

### HTTP 200 during Cisco ENCOR review (10)

- <https://www.cisco.com/c/en/us/support/docs/switches/catalyst-9300-series-switches/217714-understand-ipv4-hardware-resources-on-ca.pdf>
- <https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_eigrp/command/ire-cr-book/ire-i1.html?dtid=osscdc000283>
- <https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/qos_conmgt/configuration/xe-3s/qos-conmgt-xe-3s-book.pdf>
- <https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_ire-sha-256.html>
- <https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-wid-met.html>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/lyr2-fwd/vlan/vlan-configuration-guide/configure-vtp.html>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/command_reference/b_1715_9300_cr/layer_2_3_commands.pdf>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg.html>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/qos/b_1715_qos_9300_cg.pdf>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ha/b_1715_ha_9500_cg.html>
