# Curriculum inventory • 2026-12-15

Before and after counts use the 17469d4 checkout and the additive curriculum modules. Each cell shows baseline → current. Design counts separately tagged whiteboard briefs in design.js. Older architecture explanations are excluded from that count. Labs include worksheets and simulations. Blocks include verification commands, GUI instructions, configuration, code and fixtures. They are not all executable CLI examples.

|Domain|Topics|Interview Q&A|Blocks|Troubleshooting|Labs|Design|PL / UK topic overlays|Remaining topics|
|---|---:|---:|---:|---:|---:|---:|---:|---:|
|Core & Cross-Vendor Engineering|27 → 60|36 → 103|43 → 109|28 → 61|27 → 60|0 → 1|27 / 27|0|
|Cisco Systems|17 → 37|24 → 65|21 → 61|28 → 48|17 → 37|0 → 6|17 / 17|23|
|HPE Aruba Networking|14 → 40|28 → 83|21 → 73|23 → 49|14 → 40|0 → 3|14 / 14|0|
|Palo Alto Networks|15 → 60|27 → 117|16 → 106|16 → 61|15 → 60|0 → 5|15 / 15|0|
|Fortinet|7 → 22|9 → 41|7 → 37|7 → 22|7 → 22|0 → 2|7 / 7|18|
|Juniper Networks|10 → 21|18 → 42|14 → 36|13 → 24|10 → 21|0 → 2|10 / 10|14|
|Arista Networks|10 → 22|13 → 39|10 → 34|11 → 23|10 → 22|0 → 2|10 / 10|8|
|Extreme Networks|6 → 18|11 → 37|6 → 30|8 → 20|6 → 18|0 → 2|6 / 6|7|
|Cloud Networking|0 → 15|0 → 33|0 → 30|0 → 15|0 → 15|0 → 3|0 / 0|15|
|Application and Security Services|0 → 13|0 → 28|0 → 26|0 → 13|0 → 13|0 → 2|0 / 0|27|
|Network Automation|0 → 30|0 → 62|0 → 60|0 → 30|0 → 30|0 → 2|0 / 0|0|
|Total|106 → 338|166 → 650|138 → 602|134 → 366|106 → 338|0 → 30|106 / 106|112|

The diagnostic quiz contributes 40 additional multiple-choice questions with explanations.

The Academy role deck adds 100 predicted prompts and the timed interviews add 20 opening briefs. Their four incident rounds reuse case material and are excluded from question totals. Across all banks 810 of 810 prompts have distinct normalized text. Semantic overlap is possible. The 30 PAN assignments and 12 weekly exercises are tracked separately.

A conservative command-pattern check finds 54 new first blocks with identifiable CLI configuration lines. This is a lower bound, not a syntax or execution test. Remaining first blocks include GUI procedures, worksheets and scripts. Every new case also has a verification block. A like-for-like executable CLI count is unavailable for legacy mixed blocks.

Matched topic IDs: ipv6-ptb, ra-forwarding, ecmp-hash-skew, frr-ebgp-policy, frr-aggregate, frr-next-hop, frr-community, frr-ospf-stub, frr-ospf-drain, linux-source-policy, linux-vrf-isolation, linux-vlan-parent, linux-bridge-vlan, linux-vxlan, linux-bond, linux-blackhole, linux-rpf, linux-mtu-route, c9300-lacp-rehearsal, c9300-edge-boundary, c9300-dhcp-boundary, c9300-dai-static-cell, c9300-mst-boundary, c9300-root-contract, c9300-loopguard-evidence, ios-hsrp-tracking, c9300-ospf-passive, c9300-ospf-maintenance, cx6200-ap-trunk, cx6200-lldp-audit, cx-vsx-downlink, cx-vsx-peer-health, cx-checkpoint, cx-relay-scope, cx-lacp-partner, fg-fgcp-udp, jn-isis-net, jn-ldp-path, jn-filter-range, jn-passive-edge, jn-rpm-source, jn-count-terms, jn-31-underlay, eos-minlinks, eos-mirror-direction, eos-sflow-bias, eos-root-boundary, eos-bgp-route-budget, exos-jumbo-path, aws-nat-return, aws-tgw-separation, azure-nva-asymmetry, gcp-tagged-route, gcp-dns-shadow.

## Reference coverage

Distinct new topic reference URLs after removing section anchors: 208. Review status refers to document access during authoring. It does not certify every command, software version or linked page. Baseline sources were not reverified.

### Opened primary source (185)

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
- <https://docs.aws.amazon.com/directconnect/latest/UserGuide/resiliency_toolkit.html>
- <https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html>
- <https://docs.aws.amazon.com/vpc/latest/tgw/tgw-route-tables.html>
- <https://docs.aws.amazon.com/vpc/latest/userguide/route-table-options.html>
- <https://docs.aws.amazon.com/vpn/latest/s2svpn/VPNTunnels.html>
- <https://docs.cloud.google.com/dns/docs/zones/zones-overview>
- <https://docs.cloud.google.com/network-connectivity/docs/interconnect/tutorials/dedicated-creating-9999-availability>
- <https://docs.cloud.google.com/network-connectivity/docs/router/how-to/create-network-set-modes>
- <https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/topologies>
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
- <https://documentation.extremenetworks.com/FABRICENGINE/SW/88/FabricEngineUserGuide/GUID-B4024197-F16E-4F04-A7A1-D0816258A4D8.shtml>
- <https://documentation.extremenetworks.com/FABRICENGINE/SW/89/FabricEngineUserGuide/GUID-9CEFD4CF-9B51-4632-B924-FA2994A1BB6D.shtml>
- <https://documentation.extremenetworks.com/Fabric%20Engine%20v9.2%20Command%20References/Switch_Operating_Systems/VOSS_and_Fabric_Engine/fabric_engine_cli_commands_reference/User_EXEC/show_fa_assignment.shtml>
- <https://documentation.extremenetworks.com/Fabric%20Engine%20v9.4%20Command%20References/Switch_Operating_Systems/VOSS_and_Fabric_Engine/fabric_engine_cli_commands_reference/User_EXEC/show_isis_spbm_ip_unicast_fib.shtml>
- <https://documentation.extremenetworks.com/Fabric%20Engine%20v9.4%20Command%20References/Switch_Operating_Systems/VOSS_and_Fabric_Engine/fabric_engine_cli_commands_reference/User_EXEC/show_isis_spbm_multicast_fib.shtml>
- <https://documentation.extremenetworks.com/Fabric%20Engine%20v9.4%20Command%20References/Switch_Operating_Systems/VOSS_and_Fabric_Engine/fabric_engine_cli_commands_reference/User_EXEC/show_isis_spbm_unicast_fib.shtml>
- <https://documentation.extremenetworks.com/Fabric%20Engine%20v9.4%20Command%20References/Switch_Operating_Systems/VOSS_and_Fabric_Engine/fabric_engine_cli_commands_reference/User_EXEC/show_vlan_i_sid.shtml>
- <https://documentation.extremenetworks.com/exos_31.5/GUID-15FD4E87-34A3-46B1-B146-2B327BD5514C.shtml>
- <https://documentation.extremenetworks.com/exos_commands_31.2/GUID-94CC1765-B44C-4CD8-A694-0EC23F563F28.shtml>
- <https://documentation.extremenetworks.com/exos_commands_32.5/GUID-92BE3B9F-B4CF-4E87-91BC-DEDA67897D3C.shtml>
- <https://documentation.extremenetworks.com/exos_commands_32.7.1/GUID-AC34764D-8E5F-4D8F-BC11-D851017C01EC.shtml>
- <https://help.zscaler.com/downloads/zia/reference-architecture/tlsssl-inspection-zscaler-internet-access/TLS-SSL-Inspection-with-Zscaler-Internet-Access.pdf>
- <https://help.zscaler.com/downloads/zia/reference-architecture/traffic-forwarding-zscaler-internet-access/Traffic-Fowarding-in-ZIA-Reference-Architecture.pdf>
- <https://learn.microsoft.com/azure/virtual-wan/how-to-routing-policies>
- <https://learn.microsoft.com/azure/vpn-gateway/about-active-active-gateways>
- <https://learn.microsoft.com/en-us/azure/expressroute/designing-for-high-availability-with-expressroute>
- <https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-dns>
- <https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview>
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
- <https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_SecurityManagement_AdminGuide/CP_R82_SecurityManagement_AdminGuide.pdf>
- <https://techdocs.f5.com/kb/en-us/products/big-ip_ltm/manuals/product/ltm-concepts-11-5-1/11.html>
- <https://techdocs.f5.com/kb/en-us/products/big-ip_ltm/manuals/product/ltm-concepts-11-5-1/17.html>
- <https://techdocs.f5.com/kb/en-us/products/big-ip_ltm/manuals/product/ltm-concepts-11-5-1/6.html>
- <https://techdocs.f5.com/kb/en-us/products/big-ip_ltm/manuals/product/ltm-profiles-reference-13-0-0/6.html>
- <https://www.arista.com/assets/data/docs/Manuals/EOS-4.17.2F-Manual.pdf>
- <https://www.arista.com/en/um-eos/eos-border-gateway-protocol-bgp>
- <https://www.arista.com/en/um-eos/eos-data-transfer>
- <https://www.arista.com/en/um-eos/eos-ethernet-ports>
- <https://www.arista.com/en/um-eos/eos-evpn-and-vcs-commands>
- <https://www.arista.com/en/um-eos/eos-ipv4>
- <https://www.arista.com/en/um-eos/eos-latency-analyzer-lanz>
- <https://www.arista.com/en/um-eos/eos-quality-of-service>
- <https://www.arista.com/en/um-eos/eos-sflow>
- <https://www.arista.com/en/um-eos/eos-spanning-tree-protocol>
- <https://www.arista.com/en/um-eos/eos-vxlan-commands>
- <https://www.arubanetworks.com/techdocs/AOS-CX/10.13/PDF/l2_bridging_4100i-6000-6100-6200.pdf>
- <https://www.arubanetworks.com/techdocs/AOS-CX/10.13/PDF/monitoring_6200.pdf>
- <https://www.arubanetworks.com/techdocs/AOS-CX/10.13/PDF/vsx.pdf>
- <https://www.cisco.com/c/en/us/support/docs/ip/hot-standby-router-protocol-hsrp/13780-6.html>
- <https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/218396-troubleshoot-catalyst-9800-ap-join-or-di.html>
- <https://www.cisco.com/c/en/us/td/docs/IIOT/switches/ie3x00/config/sys-mgmt/sys-mgmt-ie3x00/g_configuring-precision-time-protocol/ptp-config-guidelines.html>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/ip/b_1712_ip_9300_cg/configuring_dhcp.html>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/ip_mcast_rtng/b_1712_ip_mcast_rtng_9300_cg.pdf>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/lyr2/b_1712_lyr2_9300_cg.pdf>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/rtng/b_1712_rtng_9300_cg.pdf>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/sec/b_1712_sec_9300_cg/configuring_dynamic_arp_inspection.pdf>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/stck_mgr_ha/b_1712_stck_mgr_ha_9300_cg.pdf>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/release_notes/ol-17-12-9300/upgrading_the_switch_software.html>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/cisco_ie3X00/software/17_4/b_redundancy_17-4_iot_switch_cg/m_hsr_iosxe_iotswitch.html>
- <https://www.cisco.com/c/en/us/td/docs/switches/lan/cisco_ie3X00/software/17_4/b_redundancy_17-4_iot_switch_cg/m_prp_17-4.html>
- <https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-10/config-guide/b_wl_17_10_cg/m_dfs_ewlc.html>
- <https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-2/config-guide/b_wl_17_2_cg/high_availability.pdf>
- <https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/config-guide/New-Configuration-Model/b_catalyst-9800-configuration-model.pdf>
- <https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html>
- <https://www.isa.org/documents/d/isa-public/white-paper-iiot-system-implementation-and-certification-based-on-isa-iec-62443>
- <https://www.juniper.net/documentation/us/en/software/junos/cli-reference/topics/ref/command/show-services-rpm-probe-results.html>
- <https://www.juniper.net/documentation/us/en/software/junos/evpn/topics/concept/evpn-route-type5-understanding.html>
- <https://www.juniper.net/documentation/us/en/software/junos/evpn/topics/task/configuring-mac-mobility-settings.html>
- <https://www.juniper.net/documentation/us/en/software/junos/evpn/topics/topic-map/evpn-mh-df-election.html>
- <https://www.juniper.net/documentation/us/en/software/junos/is-is/topics/concept/isis-configuring-understanding.html>
- <https://www.juniper.net/documentation/us/en/software/junos/ospf/topics/topic-map/configuring-ospf-interfaces.html>
- <https://www.juniper.net/documentation/us/en/software/junos/routing-policy/topics/concept/firewall-filter-stateless-guidelines-for-configuring.html>
- <https://www.juniper.net/documentation/us/en/software/junos/routing-policy/topics/concept/routing-policy-security-route-based-match-condition-understanding.html>
- <https://www.rfc-editor.org/rfc/rfc2131>
- <https://www.rfc-editor.org/rfc/rfc2308>
- <https://www.rfc-editor.org/rfc/rfc2992>
- <https://www.rfc-editor.org/rfc/rfc3021.html>
- <https://www.rfc-editor.org/rfc/rfc4456.html>
- <https://www.rfc-editor.org/rfc/rfc4861>
- <https://www.rfc-editor.org/rfc/rfc6241.html>
- <https://www.rfc-editor.org/rfc/rfc8040.html>
- <https://www.rfc-editor.org/rfc/rfc8201>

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

### Opened documentation mirror (3)

- <https://ipam.illinois.edu/wapidoc/index.html>
- <https://ipam.illinois.edu/wapidoc/objects/dhcpfailover.html>
- <https://ipam.illinois.edu/wapidoc/objects/view.html>
