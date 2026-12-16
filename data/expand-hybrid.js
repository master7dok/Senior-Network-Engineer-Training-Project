window.addCases("cloud", "AWS • Hybrid resilience and stateful transit", [
  {
    "id": "aws-dx-failure-domain",
    "title": "Direct Connect • Measure the blast radius of a location failure",
    "platform": "AWS Direct Connect • dedicated connections and private VIFs, AWS CLI v2",
    "source": "https://docs.aws.amazon.com/directconnect/latest/UserGuide/resiliency_toolkit.html",
    "why": "An architect can buy multiple circuits and still depend on one meet-me room or customer edge. Trace each private virtual interface (VIF) through physical location, routing policy and shared dependencies. A BGP failover test exercises only part of that chain.",
    "flow": "Plant 10.71.0.0/16 → CE pair → locations A and B → private VIFs → Direct Connect gateway → virtual private gateway → 10.171.0.0/16",
    "config": "Offline design fixture, no circuit order:\nA1 CE1 device-X 1 Gbit/s\nA2 CE2 device-Y 1 Gbit/s\nB1 CE3 device-Z 1 Gbit/s\nB2 CE4 device-W 1 Gbit/s\nAdvertise the same plant prefix on all four private VIFs. Model 1.4 Gbit/s aggregate peak split over many flows. Verify independent power and carrier paths separately.",
    "verify": "aws directconnect describe-connections --query 'connections[].[connectionId,location,bandwidth,connectionState]'\naws directconnect describe-virtual-interfaces --query 'virtualInterfaces[].[virtualInterfaceId,connectionId,bgpPeers[].bgpStatus]'",
    "expected": "Losing A leaves two physical Gbit/s of nominal capacity. Peak load consumes 70% only under a balanced split. A single preferred VIF cannot carry the whole peak.",
    "fault": "Every individual peer passes a withdrawal test. A site isolation exercise overloads B1 while B2 remains idle.",
    "diagnose": "Join VIFs to circuits by ID. Compare BGP policy in each direction and observed utilization. Check carrier path sharing, flow distribution and smaller downstream links before treating circuit rates as additive.",
    "lab": "Build the fixture in a worksheet. Compare one peer failure, complete loss of A and simultaneous maintenance on B2. Document reachable prefixes, likely congestion and an admission limit for each case. Use CLI only against an authorized existing sandbox. Do not start a live failover test.",
    "rollback": "Restore worksheet candidates and verify nominal capacity. A future controlled exercise needs recovery criteria for sessions, route count and application latency.",
    "qa": [
      [
        "Does four-circuit inventory prove a service guarantee?",
        "No. Confirm current contractual requirements, actual AWS endpoint diversity, customer dependencies and topology. Separately test the application objective."
      ],
      [
        "Which test would you propose first?",
        "Withdraw one dedicated test VIF through the documented failover process in an approved window. Record BGP, traffic shift and recovery. A simultaneous location loss remains a separate hypothesis."
      ]
    ]
  },
  {
    "id": "aws-vpn-maintenance",
    "title": "Site-to-Site VPN • Maintenance exposes an unused tunnel",
    "platform": "AWS managed Site-to-Site VPN • IPv4 dynamic routing on a virtual private gateway, AWS CLI v2",
    "source": "https://docs.aws.amazon.com/vpn/latest/s2svpn/VPNTunnels.html",
    "why": "One connection provides two tunnel endpoints. Successful IKE on both does not establish that the same application prefixes can survive maintenance. Check forwarding in both directions before declaring redundancy.",
    "flow": "Plant 10.72.0.0/16 → customer gateway → tunnel A or B → virtual private gateway → VPC 10.172.0.0/16",
    "config": "Simulated peers, using documentation-only outside addresses:\nA 192.0.2.10 UP, advertises plant /16 to AWS\nB 192.0.2.20 UP, outbound policy rejects plant /16\nBoth receive VPC /16. Assume propagation enabled on the test workload route table and no alternate plant route.",
    "verify": "aws ec2 describe-vpn-connections --query 'VpnConnections[].[VpnConnectionId,VgwTelemetry[*].[OutsideIpAddress,Status,AcceptedRouteCount,LastStatusChange]]'\naws ec2 describe-route-tables --filters Name=vpc-id,Values=vpc-EXAMPLE",
    "expected": "Fixture A accepted prefixes 1, B 0. Initially the workload reaches the plant through A. After A disappears no remaining accepted route covers 10.72.1.20.",
    "fault": "During maintenance users lose access despite one tunnel still reporting UP.",
    "diagnose": "Map outside IP to customer BGP peer. Compare advertised routes and accepted counts, then inspect workload routes and customer return lookup. Equal counts can still describe different prefixes.",
    "lab": "Use the fixture without cloud spend. Trace 10.172.1.10 to 10.72.1.20 and back before and after removing A. Change B's model export to permit exactly the plant prefix. Repeat with each tunnel as sole survivor and reject 10.73.0.0/16.",
    "rollback": "Restore the initial simulation. For an approved sandbox change retain previous export policies and restore if an unintended prefix appears. Avoid resetting both peers together.",
    "qa": [
      [
        "Why test new and established flows separately?",
        "A new handshake proves current reachability. Existing flows may depend on state tied to the previous route or an intermediate firewall."
      ],
      [
        "What does a second tunnel leave exposed?",
        "A single customer device, ISP access path or local power source may serve both tunnels. Model an independent customer edge for those failures."
      ]
    ]
  },
  {
    "id": "aws-tgw-appliance",
    "title": "Transit Gateway • Preserve state across availability zones",
    "platform": "AWS Transit Gateway • appliance mode on inspection VPC attachment, AWS CLI v2",
    "source": "https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html",
    "why": "A stateful appliance that sees only a SYN cannot validate the reply. In a multi-AZ inspection VPC, an attachment can maintain flow affinity to one interface for a flow's lifetime. Any additional appliance selection inside the VPC also needs a symmetric design.",
    "flow": "App AZ-a → TGW → inspection attachment → firewall → TGW → data AZ-b | reverse must revisit the same state",
    "config": "Model three VPCs, app 10.73.0.0/16, data 10.173.0.0/16 and inspection 10.203.0.0/16. Associate both workload attachments with a table steering the opposite /16 to inspection. Associate inspection with a separate table pointing both /16s to their actual attachments. Model per-AZ inspection paths and enable appliance mode only on the inspection attachment in the revised diagram.",
    "verify": "aws ec2 describe-transit-gateway-vpc-attachments --query 'TransitGatewayVpcAttachments[].[TransitGatewayAttachmentId,VpcId,SubnetIds,Options.ApplianceModeSupport]'\naws ec2 describe-route-tables --filters Name=vpc-id,Values=vpc-EXAMPLE",
    "expected": "With the revised single-TGW model, both directions use the same inspection attachment interface for one flow. Different connections need not select the same AZ.",
    "fault": "A cross-AZ handshake times out. Firewall A logs the SYN and firewall B records an out-of-state SYN-ACK.",
    "diagnose": "Correlate the reversed five-tuple and timestamps. Check both attachment associations, availability zone coverage, appliance mode and inspection subnet routes. If both directions reach one AZ, verify per-appliance steering next.",
    "lab": "Draw each lookup for 10.73.1.5:51000 → 10.173.2.8:443 and its reply. Replay the split logs, then force both paths through one modeled inspection interface. Introduce a more specific direct route and show why affinity alone cannot repair bypass.",
    "rollback": "Remove the hypothetical bypass. In a real sandbox, changing affinity can shift active traffic. Drain test flows before restoring original attachment settings.",
    "qa": [
      [
        "Can the mode compensate for multiple transit gateways?",
        "Each gateway has its own forwarding decisions. Validate that both directions actually traverse the same gateway and attachment before relying on its affinity."
      ],
      [
        "What evidence proves inspection beyond routing?",
        "Match application success with the same connection in both directions on the intended firewall, plus a controlled denied flow with its expected rule log."
      ]
    ]
  }
]);

window.addCases("cloud", "Azure • Private WAN and redundant gateways", [
  {
    "id": "azure-er-edge",
    "title": "ExpressRoute • Survive edge maintenance without losing session ownership",
    "platform": "ExpressRoute private peering • Azure CLI 2.x, IPv4",
    "source": "https://learn.microsoft.com/en-us/azure/expressroute/designing-for-high-availability-with-expressroute",
    "why": "One ExpressRoute circuit has two Microsoft-side connections typically operating active-active. That redundancy can expose a design in which different stateful customer edges independently select forward and return paths. A single peering location remains a separate dependency.",
    "flow": "10.74.0.0/16 → customer edge A/B → primary/secondary Microsoft edge → ExpressRoute gateway → 10.174.0.0/16",
    "config": "Design exercise only. Model equal plant advertisements on both peers. Put a separate unsynchronized stateful firewall on each customer path. Repeat with routed customer edges and one logical inspection tier behind them. Track connection ownership independently of circuit state.",
    "verify": "az network express-route peering list --resource-group LAB --circuit-name ER1 -o table\naz network express-route list-route-tables --resource-group LAB --name ER1 --peering-name AzurePrivatePeering --path primary -o table\n# Repeat using --path secondary",
    "expected": "Both paths learn the plant prefix. A trace showing SYN via A and SYN-ACK via B explains loss when B has no matching session. Prefix presence alone looks healthy.",
    "fault": "An ERP connection fails after provider maintenance while both private peering paths again show routes.",
    "diagnose": "Compare path-specific route tables, customer preferences, directional counters and firewall session IDs. Distinguish dropped replies from convergence delay by retrying fresh sessions after routes stabilize.",
    "lab": "Draw 10.74.1.20 to 10.174.1.30 TCP/443. In a worksheet test both asymmetric permutations, one edge down and complete location outage. Compare a shared stateful tier with two standalone firewalls. List risks that require a second circuit in another location.",
    "rollback": "Restore initial preferences in the model. For any future test preserve advertised prefixes and confirm both paths recover without sustained session loss.",
    "qa": [
      [
        "Why avoid relying solely on AS path prepending?",
        "It can influence one direction when upstream policy permits. Other attributes or more-specific routes can override it. Stateful survival must be tested separately."
      ],
      [
        "How would you justify location diversity?",
        "Map business impact of losing the facility and compare restoration time to tolerance. A second edge within that facility still shares the site risk."
      ]
    ]
  },
  {
    "id": "azure-vpn-mesh",
    "title": "VPN Gateway • Four tunnels and two customer edges",
    "platform": "Azure route-based active-active VPN Gateway • BGP-capable SKU, Azure CLI 2.x",
    "source": "https://learn.microsoft.com/azure/vpn-gateway/about-active-active-gateways",
    "why": "A managed active-active gateway exposes two instances. Connecting each customer device to only one instance leaves avoidable dependencies. Treat tunnel coverage as a matrix and verify route exchange per surviving cell.",
    "flow": "CE1 and CE2 ↔ Azure gateway instances G1 and G2 ↔ 10.175.0.0/16",
    "config": "Draw two local network gateways for different customer public IPs, each with a unique BGP peer address. Map two Azure connections to the active-active gateway. Configure the design for both CE devices to reach both Azure public endpoints and announce 10.75.0.0/16. Use a disposable diagram only.",
    "verify": "az network vnet-gateway show -g LAB -n GW --query '{active:activeActive,interfaces:ipConfigurations[].name}'\naz network vnet-gateway list-bgp-peer-status -g LAB -n GW -o table\naz network vnet-gateway list-learned-routes -g LAB -n GW -o table",
    "expected": "Full matrix CE1–G1, CE1–G2, CE2–G1, CE2–G2. Losing CE1 and G2 still leaves CE2–G1 if endpoint reachability and export policy hold.",
    "fault": "Two diagonal tunnels appear redundant until CE1 maintenance coincides with G2 unavailability.",
    "diagnose": "Cross-check instance and peer addresses, BGP state, prefixes and customer return routes. Connection-level status can hide an absent tunnel. Validate that the surviving CE still reaches the plant VLAN.",
    "lab": "Build the 2×2 matrix and enumerate all four combinations of one failed row and one failed column. Repeat with diagonal entries only. Add a missing export to one cross-link and score by bidirectional prefix coverage instead of tunnel count.",
    "rollback": "Reset the model. Converting a deployed gateway can interrupt service and change BGP addressing. Preserve original peer details and plan a supported migration separately.",
    "qa": [
      [
        "Does full mesh ensure symmetric flows?",
        "No. Independent path selection can send replies through another edge. Validate state sharing or route traffic through a common inspection tier."
      ],
      [
        "Which dependency is easy to overlook?",
        "Both CE public IPs might use one access provider or shared power. Trace physical dependencies before claiming device diversity covers a circuit outage."
      ]
    ]
  },
  {
    "id": "azure-vwan-intent",
    "title": "Virtual WAN • Private traffic inspection policy readiness",
    "platform": "Azure Virtual WAN • secured virtual hub and Azure Firewall, Azure CLI virtual-wan extension",
    "source": "https://learn.microsoft.com/azure/virtual-wan/how-to-routing-policies",
    "why": "A hub private routing policy groups branch and virtual network destinations under one security next hop. A migration based only on the Internet default route can leave private east-west flows uninspected or invalidate custom forwarding assumptions.",
    "flow": "Branch 10.76.0.0/16 → secured hub → Azure Firewall → VNet 10.176.0.0/16 | second VNet 10.177.0.0/16",
    "config": "Offline preflight. Inventory hub route tables, static routes, connection associations and propagations. Flag a defaultRouteTable static route for 10.177.0.0/16 pointing to a VNet connection. Model a supported learned route instead. Add a private routing policy targeting the hub firewall and explicit application permission for branch HTTPS only.",
    "verify": "az network vhub show -g LAB -n HUB -o json\naz network vhub route-table list -g LAB --vhub-name HUB -o json\n# Portal: Virtual hub → Effective Routes and Routing Intent",
    "expected": "A static VNet connection next hop on defaultRouteTable conflicts with intent prerequisites. After redesign, the allowed branch request and denied second-VNet request should both generate firewall evidence with different actions.",
    "fault": "A team enables Internet inspection and assumes all internal WAN traffic is covered. Branch flows succeed without matching firewall records.",
    "diagnose": "Inspect private and Internet policy objects separately. Compare effective routes in both directions, address coverage and security rules. Verify diagnostic logs with a known control before interpreting missing events.",
    "lab": "Construct a matrix for branch→VNet1 HTTPS, VNet2→VNet1 HTTPS and branch→Internet. Mark which policy governs each flow and its expected enforcement point. List incompatible routes before proposing any deployment. Keep Internet egress out of the private acceptance test.",
    "rollback": "Save a complete association and propagation map before changes. In the model reconstruct the original tables explicitly and compare effective routes. Removing intent alone is insufficient evidence of recovery.",
    "qa": [
      [
        "Can separate private policies in one hub select different appliances per branch?",
        "A hub has at most one private policy with one next-hop resource. Revisit hub boundaries and supported segmentation options for incompatible requirements."
      ],
      [
        "How would you prove the rollout failed safely?",
        "Show a denied negative control with the expected firewall action and confirm no alternate direct path. A timeout without supporting evidence could simply be a missing route."
      ]
    ]
  }
]);

window.addCases("cloud", "Google Cloud • Hybrid reachability across regions", [
  {
    "id": "gcp-ha-vpn-failure",
    "title": "HA VPN • Rehearse a peer device outage",
    "platform": "Google Cloud HA VPN • IPv4 and Cloud Router, gcloud CLI",
    "source": "https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/topologies",
    "why": "Two tunnels ending on one Google interface leave the other interface unused. Equally, a redundant cloud gateway cannot compensate for a shared customer device. Map tunnel endpoints and route advertisements together.",
    "flow": "Plant 10.77.0.0/16 → peer A or B → HA VPN interface 0 or 1 → VPC 10.177.0.0/16",
    "config": "Fixture for two independent peer devices represented by an external VPN gateway with two redundancy interfaces. Pair peer A to interface 0 and B to interface 1. Allocate different BGP link ranges 169.254.10.0/30 and 169.254.10.4/30. Both peers announce the plant /16. Accept the VPC range on both.",
    "verify": "gcloud compute vpn-gateways get-status lab-gw --region=europe-west1\ngcloud compute routers get-status lab-router --region=europe-west1 --format='yaml(result.bgpPeerStatus)'",
    "expected": "Each Google interface has a tunnel and established BGP peer in the baseline. During loss of A only B remains. A lower preference route through B can still provide backup if eligible.",
    "fault": "Both tunnels are healthy, but B advertises only 10.77.0.0/24. Traffic to 10.77.8.20 fails when A disappears.",
    "diagnose": "Compare exact prefixes learned from each peer with the workload destination. Confirm return routes on the plant gateway and verify the peer routers can reach the same LAN after a local failure.",
    "lab": "Model probes to 10.77.0.20 and 10.77.8.20 from 10.177.0.4. Remove each peer in turn. Correct B to advertise the authorized /16 only if it can forward that whole range. Repeat and document expected route convergence.",
    "rollback": "Reinstate modeled peers. For future live testing, preserve export filters and verify no unrelated subnet becomes reachable after failback.",
    "qa": [
      [
        "What if only the /24 behind B is reachable locally?",
        "Do not advertise a false aggregate. Provide internal transit or define a narrower continuity commitment. Otherwise a working tunnel masks a black hole."
      ],
      [
        "Can a green tunnel prove an availability commitment?",
        "Verify supported topology, both gateway interfaces, peer redundancy and current terms. Application availability also depends on LAN routing, capacity and state."
      ]
    ]
  },
  {
    "id": "gcp-dynamic-scope",
    "title": "Cloud Router • Regional route scope during disaster recovery",
    "platform": "Google Cloud VPC • dynamic routing mode, gcloud CLI",
    "source": "https://docs.cloud.google.com/network-connectivity/docs/router/how-to/create-network-set-modes",
    "why": "A global VPC can use regional dynamic routing. A route learned in one region may be absent from another despite healthy BGP. Moving a workload can therefore change private reachability without changing the branch.",
    "flow": "Branch 10.78.0.0/16 ↔ Cloud Router europe-west1 ↔ VPC → primary europe-west1 or standby europe-west4",
    "config": "Paper topology. Use one custom VPC with 10.178.1.0/24 in europe-west1 and 10.178.4.0/24 in europe-west4. Only europe-west1 learns the branch /16. No competing routes. Model REGIONAL then GLOBAL routing mode. Keep branch return reachability to both workload ranges explicit in both cases.",
    "verify": "gcloud compute networks describe lab-net --format='yaml(routingConfig)'\ngcloud compute routers get-status lab-router --region=europe-west1 --format='yaml(result.bestRoutesForRouter)'\n# Compare applicable routes for each VM NIC in the VPC console.",
    "expected": "With regional scope, only the primary region uses the learned branch prefix. With global scope, both regions can use it in this model. A local Cloud Router best route is insufficient evidence of remote NIC forwarding.",
    "fault": "Standby VM reaches other VPC subnets but cannot reach the branch. Its firewall policy matches the working primary.",
    "diagnose": "Inspect dynamic routing mode and source region before changing MED. Distinguish network-wide scope from best-path selection. Check what is advertised back to the branch, especially with custom advertisement lists.",
    "lab": "Build four rows crossing routing mode with workload region. Trace both directions to 10.78.1.8. Then omit the standby /24 from branch return routes. Identify why global scope no longer fixes the entire flow. Estimate the impact on every other attached region.",
    "rollback": "Restore the initial worksheet. Any network-wide mode change needs a full learned and advertised prefix comparison before rollback, including unrelated attachments.",
    "qa": [
      [
        "Does global scope survive a complete loss of europe-west1?",
        "No. Both workloads still rely on a single regional entry point. Provide an independent attachment and routing path in another region."
      ],
      [
        "Why avoid tuning MED first?",
        "An inapplicable path cannot be made eligible through preference. Establish which candidates exist in the source region, then compare their attributes."
      ]
    ]
  },
  {
    "id": "gcp-interconnect-domains",
    "title": "Dedicated Interconnect • Two metros and four dependency chains",
    "platform": "Google Cloud Dedicated Interconnect • multi-region reference topology, gcloud CLI",
    "source": "https://docs.cloud.google.com/network-connectivity/docs/interconnect/tutorials/dedicated-creating-9999-availability",
    "why": "A physical connection and a regional VLAN attachment solve different problems. A fully redundant optical order can still leave one VPC attached through only one region. Audit dependencies per VPC before describing a design as resilient.",
    "flow": "Metro A domains 1/2 → VLAN A1/A2 → router R1 in region 1 | metro B domains 1/2 → VLAN B1/B2 → R2 in region 2",
    "config": "Reference worksheet, no physical order. Use global dynamic routing, one VPC, four distinct connections across two metros and both edge availability domains in each. Map each connection to its own attachment in the corresponding region. Terminate regional BGP sessions on the local Cloud Router. Give each path 10 Gbit/s nominal capacity.",
    "verify": "gcloud compute interconnects list\ngcloud compute interconnects attachments list\ngcloud compute routers list\ngcloud compute networks describe lab-net --format='value(routingConfig.routingMode)'",
    "expected": "Four unique physical dependencies and four attachments cover two regions. After loss of one metro, two links remain with 20 Gbit/s nominal aggregate. At a 12 Gbit/s peak the surviving pair needs usable distribution.",
    "fault": "A procurement diagram shows four lines, but both attachments in region 2 depend on a single physical connection. Its failure removes both paths together.",
    "diagnose": "Join connection IDs to attachment records, edge domains, region, router and peer. Validate capacities and routing mode. Include customer cross-connects and building entries in the failure analysis.",
    "lab": "Build a four-row dependency matrix and cross out each metro in turn. Model duplicate physical parentage for B1 and B2. Compare failure of that parent to failure of only one VLAN. Add a 10 Gbit/s customer bottleneck and calculate the 2 Gbit/s shortfall.",
    "rollback": "Remove the duplicate dependency in the worksheet. Retain the original inventory separately. Validate actual cloud and carrier requirements before proposing implementation.",
    "qa": [
      [
        "Would adding a second Cloud Router in the same region fix shared physical risk?",
        "No. Separate control-plane objects cannot replace missing circuits or independent edge domains. Resolve the physical mapping first."
      ],
      [
        "Can you promise 99.99% from this exercise?",
        "The diagram uses the vendor's multi-region reference requirements. Contract eligibility needs deployment verification, and the end-to-end application has additional dependencies."
      ]
    ]
  }
]);

