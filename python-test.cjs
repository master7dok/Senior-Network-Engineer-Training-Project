// Run only local, reviewed Python exercises. No device or account access.
require('./validate.cjs')
const assert=require('node:assert/strict')
const {execFileSync}=require('node:child_process')
const vendor=LEARNING_HUB.vendors.find(v=>v.id==='automation')
const cases=vendor.categories.flatMap(c=>c.subcategories.flatMap(s=>s.topics))
const tests=cases.filter(t=>t.tags[0].startsWith('Python 3.11+'))
assert(tests.length>=22)
for(const topic of tests){
 const actual=execFileSync(process.env.PYTHON||'python3',['-I','-c',topic.cliConfigs[0].code],{encoding:'utf8',timeout:5000})
 assert.equal(actual.trim().replaceAll('\r',''),topic.expected,topic.id)
 console.log('PASS',topic.id)
}
const topics=LEARNING_HUB.vendors.flatMap(v=>v.categories.flatMap(c=>c.subcategories.flatMap(s=>s.topics)))
for(const [file,out] of Object.entries(WORKSHOP_OUTPUTS)){
 const matches=topics.flatMap(t=>t.cliConfigs).filter(c=>c.file===file)
 assert.equal(matches.length,1,file)
 const txt=execFileSync(process.env.PYTHON||'python3',['-I','-c',matches[0].code],{encoding:'utf8',timeout:5000})
 assert.equal(txt.trim().replaceAll('\r',''),out,file)
 console.log('PASS',file)
}
for(const [id,index,output] of [
 ['fg-api-vdom',0,'HOLD'],
 ['pan-api-job-proof',0,'RECONCILE\nRECONCILE\nHOLD\nTEST'],
 ['nios-wapi-page',0,"['192.0.2.0/24', '198.51.100.0/24']"],
 ['aos10-bucket-map',1,'01:02:04 7\n01:02:07 4']
]){
 const code=topics.find(t=>t.id===id).cliConfigs[index].code
 const actual=execFileSync(process.env.PYTHON||'python3',['-I','-c',code],{encoding:'utf8',timeout:5000})
 assert.equal(actual.trim().replaceAll('\r',''),output,id)
 console.log('PASS',id)
}
for(const [id,output,status] of [
 ['netbox-page-integrity','Hold reconciliation',1],
 ['netbox-scope-filters','11,13',0],
 ['zia-pac-decision','DIRECT\nPROXY edge-a.example.test:8080; PROXY edge-b.example.test:8080',0]
]){
 const code=topics.find(t=>t.id===id).cliConfigs[0].code
 const actual=require('node:child_process').spawnSync(process.execPath,['-e',code],{encoding:'utf8',timeout:5000})
 assert.equal(actual.status,status,id)
 assert.equal(actual.stdout.trim().replaceAll('\r',''),output,id)
 console.log('PASS',id)
}
for(const labTest of [
 'labs/bgp-leak/test_bgp_leak.py',
 'labs/netdevops/test_netdevops.py',
 'labs/pcaps/test_pcaps.py',
 'labs/inventory-compliance/test_compliance.py',
 'labs/cert-expiry-audit/test_cert_audit.py',
 'labs/config-drift-gitops/test_drift_gitops.py',
 'labs/pre-post-validation/test_validation.py',
 'labs/netbox-reconciliation/test_reconciliation.py',
 'labs/firmware-lifecycle/test_firmware_lifecycle.py',
 'labs/health-compliance-reporting/test_health_compliance.py',
 'labs/interface-health-analyzer/test_interface_health.py',
 'labs/bgp-policy-validator/test_bgp_policy.py',
 'labs/evpn-vxlan-consistency/test_evpn_vxlan.py',
 'labs/k8s-connectivity-evidence/test_k8s_evidence.py',
 'labs/migration-readiness-assessor/test_migration_readiness.py',
 'labs/f5-as3-policy-auditor/test_as3_auditor.py',
 'labs/fw-nat-shadow-analyzer/test_nat_shadow.py',
 'labs/ddi-split-dns-consistency/test_split_dns.py',
 'labs/sse-pac-bypass-validator/test_pac_sse.py',
 'labs/pki-chain-crl-ocsp-auditor/test_pki_chain.py',
 'labs/e2e-packet-path-tracer/test_e2e_tracer.py',
 'labs/cdn-waf-origin-verifier/test_cdn_origin.py',
 'labs/ztna-posture-scim-reconciler/test_ztna_scim.py',
 'labs/cisco-stack-health-analyzer/test_stack_health.py',
 'labs/cisco-svl-redundancy-validator/test_svl_redundancy.py',
 'labs/cisco-etherchannel-analyzer/test_etherchannel.py',
 'labs/cisco-stp-root-validator/test_stp_root.py',
 'labs/cisco-optical-budget-calc/test_optical_budget.py',
 'labs/cisco-poe-budget-planner/test_poe_budget.py',
 'labs/cisco-iosxe-upgrade-readiness/test_upgrade_readiness.py',
 'labs/cisco-hardware-lifecycle-report/test_lifecycle_report.py',
 'labs/rt-bgp-bestpath-auditor/test_bgp_bestpath_auditor.py',
 'labs/rt-ospf-lsdb-analyzer/test_ospf_lsdb_analyzer.py',
 'labs/rt-redist-loop-detector/test_redist_loop_detector.py',
 'labs/rt-ipv6-ndp-acl-auditor/test_ipv6_ndp_acl_auditor.py',
 'labs/rt-qos-policy-validator/test_qos_policy_validator.py',
 'labs/rt-mcast-rpf-auditor/test_mcast_rpf_auditor.py',
 'labs/rt-bfd-fhrp-convergence/test_bfd_fhrp_convergence.py',
 'labs/rt-isis-area-leak-checker/test_isis_area_leak_checker.py',
 'labs/rt-vrf-mpls-leak-auditor/test_vrf_mpls_leak_auditor.py',
 'labs/rt-mtu-mss-pmtud-calc/test_mtu_mss_pmtud.py',
 'labs/nac-psn-capacity-planner/test_psn_capacity_planner.py',
 'labs/nac-cert-eku-validator/test_nac_cert_eku_validator.py',
 'labs/nac-policy-consistency-checker/test_nac_policy_consistency.py',
 'labs/nac-switch-session-analyzer/test_nac_switch_session_analyzer.py',
 'labs/nac-radius-attr-mapper/test_nac_radius_attr_mapper.py',
 'labs/nac-ise-auth-trend-analyzer/test_ise_auth_trend_analyzer.py',
 'labs/nac-endpoint-inventory-recon/test_nac_endpoint_recon.py',
 'labs/nac-radius-acct-analyzer/test_radius_acct_analyzer.py',
 'labs/nac-dyn-vlan-validator/test_nac_dyn_vlan_validator.py',
 'labs/nac-migration-readiness/test_nac_migration_readiness.py',
 'labs/catc-aruba-central-normalizer/test_aruba_central_normalizer.py',
 'labs/catc-capacity-dashboard-builder/test_capacity_dashboard.py',
 'labs/catc-change-report-generator/test_change_report_generator.py',
 'labs/catc-event-webhook-processor/test_event_webhook_processor.py',
 'labs/catc-health-trend-analyzer/test_health_trend_analyzer.py',
 'labs/catc-inventory-collector/test_catc_inventory_collector.py',
 'labs/catc-lifecycle-reporter/test_lifecycle_reporter.py',
 'labs/catc-logical-physical-reconciler/test_logical_physical_reconciler.py',
 'labs/catc-multisite-config-compliance/test_multisite_compliance.py',
 'labs/catc-netbox-reconciler/test_catc_netbox_reconciler.py',
 'labs/catc-pagination-validator/test_catc_pagination_validator.py',
 'labs/catc-stack-svl-validator/test_stack_svl_validator.py',
 'labs/catc-swim-compliance-analyzer/test_swim_compliance_analyzer.py',
 'labs/catc-swim-readiness-engine/test_swim_readiness_engine.py',
 'labs/catc-topology-graph-builder/test_catc_topology_graph.py',
 'labs/wifi-ap-inventory-reconciler/test_ap_inventory_reconciler.py',
 'labs/wifi-channel-utilization-analyzer/test_channel_util.py',
 'labs/wifi-client-roaming-analyzer/test_roaming_analyzer.py',
 'labs/wifi-rssi-snr-auditor/test_rssi_snr_auditor.py',
 'labs/wifi-rf-profile-compliance/test_rf_profile_compliance.py',
 'labs/wifi-ap-join-log-analyzer/test_ap_join_logs.py',
 'labs/wifi-radius-session-correlator/test_radius_correlator.py',
 'labs/wifi-poe-capacity-planner/test_wifi_poe_planner.py',
 'labs/wifi-site-migration-readiness/test_wifi_migration_readiness.py',
 'labs/wifi-client-health-dashboard/test_wifi_health_dashboard.py',
 'labs/wifi-ssid-policy-comparator/test_ssid_comparator.py',
 'labs/wifi-cisco-aruba-normalizer/test_cisco_aruba_normalizer.py',
 'labs/sda-lisp-mapcache-analyzer/test_lisp_mapcache.py',
 'labs/sda-vxlan-mtu-auditor/test_vxlan_mtu.py',
 'labs/sda-underlay-isis-checker/test_isis_underlay.py',
 'labs/sda-sgt-matrix-auditor/test_sgt_matrix.py',
 'labs/sda-fabric-role-validator/test_fabric_roles.py',
 'labs/sda-border-fusion-route-checker/test_border_fusion.py',
 'labs/sda-anycast-gw-consistency/test_anycast_gw.py',
 'labs/sda-extended-node-auditor/test_extended_nodes.py',
 'labs/sda-host-mobility-tracker/test_host_mobility.py',
 'labs/sda-migration-readiness-engine/test_sda_migration.py',
 'labs/sdwan-device-inventory/test_inventory.py',
 'labs/sdwan-control-connections/test_control.py',
 'labs/sdwan-cert-expiry/test_certs.py',
 'labs/sdwan-omp-reconciler/test_omp.py',
 'labs/sdwan-tloc-consistency/test_tloc.py',
 'labs/sdwan-bfd-analyzer/test_bfd.py',
 'labs/sdwan-sla-monitor/test_sla.py',
 'labs/sdwan-aar-selector/test_aar.py',
 'labs/sdwan-loop-prevention/test_loops.py',
 'labs/sdwan-policy-consistency/test_policy.py',
 'labs/sdwan-vpn-segmentation/test_vpn_seg.py',
 'labs/sdwan-qos-planner/test_qos.py',
 'labs/sdwan-wan-cost-optimizer/test_cost.py',
 'labs/sdwan-migration-readiness/test_readiness.py',
 'labs/sdwan-config-drift/test_drift.py',
 'labs/nexus-capacity-planner/test_capacity_planner.py',
 'labs/nexus-vpc-consistency/test_vpc_consistency.py',
 'labs/nexus-vpc-failure-matrix/test_vpc_failures.py',
 'labs/nexus-lacp-analyzer/test_lacp_analyzer.py',
 'labs/nexus-vlan-trunk-auditor/test_vlan_trunks.py',
 'labs/nexus-optical-budget/test_optical_budget.py',
 'labs/nexus-interface-errors/test_interface_errors.py',
 'labs/nexus-mac-movement/test_mac_movement.py',
 'labs/nexus-routing-health/test_routing_health.py',
 'labs/nexus-hardware-inventory/test_nexus_inventory.py',
 'labs/nexus-upgrade-readiness/test_upgrade_readiness.py',
 'labs/nexus-config-drift/test_nxos_drift.py',
 'labs/evpn-fabric-capacity/test_evpn_fabric.py',
 'labs/evpn-underlay-reachability/test_underlay_reachability.py',
 'labs/evpn-vtep-inventory/test_vtep_inventory.py',
 'labs/evpn-vlan-vni-auditor/test_vlan_vni.py',
 'labs/evpn-route-interpreter/test_evpn_routes.py',
 'labs/evpn-rt-import-matrix/test_rt_import.py',
 'labs/evpn-tenant-isolation/test_tenant_isolation.py',
 'labs/evpn-mac-mobility/test_mac_mobility.py',
 'labs/evpn-bum-replication/test_bum_replication.py',
 'labs/evpn-arp-consistency/test_arp_consistency.py',
 'labs/evpn-irb-packet-walk/test_irb_walk.py',
 'labs/evpn-mtu-calculator/test_vxlan_mtu.py',
 'labs/evpn-ecmp-health/test_evpn_ecmp.py',
 'labs/evpn-overlay-health/test_overlay_health.py',
 'labs/evpn-migration-readiness/test_evpn_migration.py',
 'labs/multisite-dci-capacity/test_dci_capacity.py',
 'labs/multisite-replication-window/test_replication_window.py',
 'labs/multisite-path-diversity/test_srlg_diversity.py',
 'labs/multisite-bgw-health/test_bgw_health.py',
 'labs/multisite-fabric-tracking/test_bgw_tracking.py',
 'labs/multisite-route-propagation/test_multisite_routes.py',
 'labs/multisite-tenant-extension/test_tenant_extension.py',
 'labs/multisite-return-path/test_return_path.py',
 'labs/multisite-ndfc-inventory/test_ndfc_inventory.py',
 'labs/multisite-ndfc-drift/test_ndfc_drift.py',
 'labs/multisite-ndfc-task-monitor/test_ndfc_tasks.py',
 'labs/multisite-maintenance-readiness/test_gir_readiness.py',
 'labs/multisite-dr-dependencies/test_dr_dependencies.py',
 'labs/multisite-rto-rpo/test_rto_rpo.py',
 'labs/multisite-incident-timeline/test_incident_timeline.py',
 'labs/aci-fabric-inventory/test_fabric_inventory.py',
 'labs/aci-apic-cluster-health/test_apic_cluster.py',
 'labs/aci-managed-object-parser/test_aci_mo.py',
 'labs/aci-dn-relationship-validator/test_dn_relations.py',
 'labs/aci-vlan-pool-auditor/test_vlan_pools.py',
 'labs/aci-access-policy-checker/test_access_policies.py',
 'labs/aci-epg-binding-validator/test_epg_bindings.py',
 'labs/aci-tenant-dependency-map/test_tenant_dependencies.py',
 'labs/aci-bd-subnet-auditor/test_bd_subnets.py',
 'labs/aci-contract-matrix/test_contract_matrix.py',
 'labs/aci-filter-validator/test_filters.py',
 'labs/aci-endpoint-reconciliation/test_endpoint_reconciliation.py',
 'labs/aci-mac-movement/test_ep_mobility.py',
 'labs/aci-l3out-routing/test_l3out_routing.py',
 'labs/aci-external-epg-classifier/test_external_epg.py',
 'labs/aci-config-drift/test_aci_drift.py',
 'labs/aci-migration-readiness/test_aci_migration.py',
 'labs/aci-fault-timeline/test_aci_faults.py'
]){
 execFileSync(process.env.PYTHON||'python3',['-B',require('node:path').join(__dirname,labTest)],{cwd:__dirname,encoding:'utf8',timeout:15000})
 console.log('PASS',labTest)
}
