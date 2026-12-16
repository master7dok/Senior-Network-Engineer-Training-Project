// Ordered supplemental reading. The 81 original roadmap links remain independent.
{
 const pan=[
 'pan-cert-lifecycle pan-commit-ownership',
 'pan-app-port-exception pan-profile-coverage',
 'pan-publish-http pan-stage-map',
 'pan-selector-gap pan-vpn-one-way',
 'pan-ha-continuity fg-fgcp-udp',
 'panorama-rule-layers panorama-stack-collision',
 'pan-syslog-gaps log-timeline',
 'pan-pbf-cache pan-stage-map',
 'pan-shared-identity cppm-coa-session',
 'pan-decrypt-scope pan-tls-boundary',
 'azure-nva-asymmetry pan-logical-router-scope',
 'pan-hairpin-snat forti-vip-publish',
 'pan-ha-failure-vote pan-ha-continuity',
 'pan-stage-map pan-syslog-gaps',
 'pan-optimizer-migration forti-central-snat',
 'pan-commit-ownership backup-integrity',
 'pan-app-port-exception pan-optimizer-migration',
 'forti-central-snat ltm-return-snat',
 'gp-split-route gp-internal-ptr',
 'pan-monitor-target pan-ha-failure-vote',
 'panorama-rule-layers panorama-object-shadow',
 'pan-software-stage pan-upgrade-ha',
 'pan-stage-map eos-mirror-direction',
 'pan-profile-coverage pan-wildfire-report',
 'pan-tls-triage ltm-tls-legs',
 'pan-bgp-export frr-next-hop',
 'pan-pbf-cache fg-sla-return',
 'pan-ha-continuity pan-ospf-grace-budget',
 'pan-api-job-proof change-state',
 'panorama-standalone-import ot-conduit-review'
 ]
 const weeks=[
 ['pan-commit-ownership pan-profile-coverage pan-app-port-exception pan-shared-identity pan-edl-trust','nac','Produce a least-privilege matrix covering two users, one unknown identity and three services. Explain each deny and identify the expected log.'],
 ['pan-publish-http pan-hairpin-snat pan-stage-map pan-proxy-split forti-vip-publish','publish','Annotate pre- and post-translation tuples at both observation points. Demonstrate two positive tests and a denied neighboring service.'],
 ['pan-selector-gap pan-vpn-one-way gp-split-route gp-renewal-sni fg-ipsec-rekey','tunnels','Submit a paired SPI and counter timeline with one isolated selector fault. Account for the return path before proposing a tunnel reset.'],
 ['pan-ha-continuity pan-ha-failure-vote pan-upgrade-ha panorama-scope-review fg-fgcp-udp','ha','Compare measured new-session and persistent-session recovery. Deliver a written go or rollback decision including one shared failure that election cannot fix.'],
 ['c9300-lacp-rehearsal cx-lacp-partner cx6200-ap-trunk cx-vsx-downlink c9300-install-gate','upgrade','Map both ends of a trunk and every allowed VLAN. Prove the residual capacity calculation and record the last safe rollback time.'],
 ['cppm-service-trace cppm-role-contract cppm-coa-session central-roam-timeline airwave-shift-diagnostics','roaming','Link a RADIUS decision to a live edge session. Present a synchronized client timeline and separate authentication delay from media loss.'],
 ['cx-ospf-peer c9300-ospf-passive frr-ospf-stub frr-ospf-drain pan-ospf-grace-budget','l2','Draw expected neighbor states and two failure paths. Explain the difference between adjacency restoration and stable application forwarding.'],
 ['frr-ebgp-policy frr-next-hop frr-community jn-filter-range jn-rr-path-visibility','bgp','Submit an exact export contract with at least three denied test prefixes. Demonstrate the selected next hop at a second router.'],
 ['route-gate aws-tgw-separation azure-nva-asymmetry gcp-tagged-route tf-plan-exit','azure','Run a route check against two destinations and a deliberately wrong next hop. Map each cloud decision to the correct association or network scope.'],
 ['eos-rt-hub-spoke eos-vxlan-replication jn-pure-prefix eos-ecn-feedback eos-lanz-incast','fabric','Present a tenant reachability matrix and explain one missing import. Separate overlay failure from physical congestion using two independent observations.'],
 ['ot-mrp-domain ot-prp-lan-diversity ot-conduit-review aws-dx-failure-domain site-batches','ot','Deliver a two-page HLD with named owners, shared dependencies and one tolerated failure per layer. Attach the addressing and service matrix as the LLD.'],
 ['ot-switch-window change-overlap change-state collector-failures latency-distribution','leadership','Conduct a timed change review, compare predicted and observed recovery, and write an English incident summary. Identify one test that could falsify the proposed root cause.']
 ]
 window.PAN_PATH.forEach((r,i)=>r.readings=pan[i].split(' '))
 window.WEEKS.forEach((r,i)=>{
   const [ids,panel,deliverable]=weeks[i]
   Object.assign(r,{readings:ids.split(' '),panel,deliverable})
 })
}
