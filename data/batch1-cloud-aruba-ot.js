// Batch 1 Deep Cloud, HPE Aruba & OT/ICS Engineering Modules
// Safely appends 6 progressive topics across existing cloud (3), aruba (2), and core-engineering (1 OT).
(() => {
  const vendors = (window.LEARNING_HUB && window.LEARNING_HUB.vendors) || [];

  const ensureCategory = (vendor, catDef) => {
    if (!vendor) return null;
    let cat = vendor.categories.find(c => c.id === catDef.id);
    if (!cat) {
      cat = { ...catDef, subcategories: [] };
      vendor.categories.push(cat);
    }
    return cat;
  };

  const ensureSubcategory = (cat, subDef) => {
    if (!cat) return null;
    let sub = cat.subcategories.find(s => s.id === subDef.id);
    if (!sub) {
      sub = { ...subDef, topics: [] };
      cat.subcategories.push(sub);
    }
    return sub;
  };

  const addTopic = (vendor, catDef, subDef, topic, hours = 3) => {
    if (!vendor) return;
    const cat = ensureCategory(vendor, catDef);
    const sub = ensureSubcategory(cat, subDef);
    if (!sub) return;
    if (!sub.topics.some(t => t.id === topic.id)) {
      sub.topics.push(topic);
      if (typeof vendor.estimatedHours === 'number') {
        vendor.estimatedHours += hours;
      }
    }
  };

  // ===========================================================================
  // PART 1: CLOUD NETWORKING (3 Topics)
  // ===========================================================================
  const cloud = vendors.find(v => v.id === 'cloud');
  const cloudArchCat = {
    id: 'cloud-architecture-connectivity',
    name: 'Cloud & Multicloud Network Architecture',
    icon: '☁',
    summary: 'Enterprise AWS, Azure, and Multicloud routing: Inspection VPCs with TGW/GWLB, Azure Virtual WAN & ExpressRoute, Route Server, and Split-DNS / FinOps.'
  };

  // 1. AWS Inspection VPC (TGW Appliance Mode, GWLB Geneve UDP/6081, PrivateLink)
  addTopic(
    cloud,
    cloudArchCat,
    {
      id: 'aws-transit-inspection',
      name: 'AWS Transit Gateway & GWLB Inspection Architecture',
      summary: 'Centralized AWS Inspection VPC design using Transit Gateway Appliance Mode, Gateway Load Balancer (Geneve UDP/6081), and PrivateLink.'
    },
    {
      id: 'cloud-aws-tgw-gwlb-inspection',
      title: 'AWS Inspection VPC: TGW Appliance Mode, GWLB (Geneve UDP/6081) & PrivateLink',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Scale symmetrical East-West and North-South inspection in AWS using TGW Appliance Mode, Gateway Load Balancer Geneve (UDP/6081) endpoints, and PrivateLink separation.',
      tags: ['AWS', 'Transit Gateway', 'Appliance Mode', 'Gateway Load Balancer', 'Geneve 6081', 'PrivateLink', 'Inspection VPC'],
      overview: 'Scaling stateful third-party firewalls (Palo Alto VM-Series, FortiGate-VM) inside AWS without routing asymmetry or single-AZ bottlenecks requires combining Transit Gateway (TGW) Appliance Mode with AWS Gateway Load Balancer (GWLB). GWLB encapsulates traffic in Geneve (UDP/6081) to auto-scaling firewall pools via VPC Endpoints while preserving original client IPs, whereas AWS PrivateLink cleanly separates East-West SaaS/API publishing from L3 transit inspection.',
      keyConcepts: [
        {
          term: 'TGW Appliance Mode (Cross-AZ Flow Symmetry)',
          detail: 'By default, Transit Gateway keeps traffic inside the source Availability Zone until reaching the destination attachment—causing multi-AZ flows to hit Firewall-AZ1 outbound and Firewall-AZ2 on return. Enabling `ApplianceModeSupport=enable` on the Inspection VPC TGW attachment hashes flows consistently to the same AZ across both directions.'
        },
        {
          term: 'Gateway Load Balancer (GWLB) & Geneve (UDP/6081)',
          detail: 'GWLB acts as a transparent bump-in-the-wire Layer 3 load balancer + health aggregator. Spoke traffic hits a GWLB Endpoint (`gwlbe`) in the Inspection VPC, is encapsulated in Geneve (UDP/6081) to a healthy NGFW target, inspected, and returned over Geneve with the original 5-tuple intact.'
        },
        {
          term: 'Inspection VPC Subnet & Route Table Separation',
          detail: 'A production Inspection VPC uses dedicated per-AZ subnets: TGW Attachment subnets (`0.0.0.0/0 -> gwlbe` in same AZ), GWLB/Firewall subnets (firewalls return Geneve back to GWLB), and optional NAT Gateway/Egress subnets (for centralized Internet egress via `gwlbe -> NAT GW -> IGW`).'
        },
        {
          term: 'AWS Endpoint Services & PrivateLink vs TGW Transit',
          detail: 'PrivateLink creates an Interface VPC Endpoint (`vpce`) backed by a producer Network Load Balancer (NLB). Consumer-to-producer TCP flows stay entirely on AWS Hyperplane without TGW peering, without public internet, and even across overlapping CIDRs—ideal for SaaS/internal APIs that do not require L3 hub routing.'
        }
      ],
      architectureDetails: [
        'Packet Flow in Centralized East-West + Egress Inspection: Spoke-A (AZ1, 10.10.1.5) -> Spoke-A TGW Route Table (`0.0.0.0/0 -> tgw`) -> TGW Spoke Association Table (`0.0.0.0/0 -> Inspection Attachment`, Appliance Mode ON hashes flow to AZ1 or AZ2 consistently) -> Inspection VPC TGW Subnet Route Table (`0.0.0.0/0 -> gwlbe-azX`) -> GWLB (Geneve UDP/6081) -> NGFW -> `gwlbe-azX` -> Inspection `gwlbe` Subnet Route Table (`10.0.0.0/8 -> tgw`, `0.0.0.0/0 -> natgw-azX`) -> Spoke-B or Internet.',
        'Health Check & Geneve MTU Trap: GWLB target group health checks commonly probe TCP/443 or TCP/80 on the firewall management/dataplane interface; ensure firewall Security Groups allow UDP/6081 AND health-check probes from the GWLB subnet! GWLB supports 8500-byte jumbo frames inside the VPC to absorb Geneve headers—verify NGFW virtual NICs support Geneve MTU and enable TCP MSS clamping (`1380–1420`) for hybrid paths.',
        'Preconditions Before Modifying TGW or Inspection Route Tables: Snapshot existing TGW route table associations/propagations and Inspection VPC route tables via AWS CLI/Terraform state, confirm `ApplianceModeSupport` state, and verify at least two healthy firewall targets across >=2 Availability Zones (`aws elbv2 describe-target-health`).',
        'Operational Risk Warning: Pointing the Inspection `gwlbe` subnet route table `0.0.0.0/0` back to `gwlbe` instead of `natgw`/`tgw` creates an immediate forwarding loop; similarly, toggling `ApplianceModeSupport` on an active Inspection VPC attachment causes transient re-hashing of live multi-AZ sessions.',
        'Deterministic Rollback Procedure: (1) Keep an uninspected emergency bypass static route or previous TGW route-table association snapshot documented; (2) If GWLB target health drops or asymmetric drops occur during cutover, revert the Spoke TGW Route Table propagation directly back to peer spokes/egress (bypassing the Inspection attachment) or restore the prior Terraform/CloudFormation route table state, then verify `aws ec2 search-transit-gateway-routes` and target health.'
      ],
      cliConfigs: [
        {
          title: 'Enable TGW Appliance Mode, Inspect GWLB Geneve Target Group & Endpoint Routes',
          platform: 'AWS CLI v2 (Inspection VPC & Transit Gateway)',
          code: `# 1. Enable Appliance Mode on existing TGW Inspection VPC Attachment (critical for multi-AZ symmetry)
aws ec2 modify-transit-gateway-vpc-attachment \\
  --transit-gateway-attachment-id "$INSPECTION_TGW_ATT_ID" \\
  --options ApplianceModeSupport=enable

# 2. Verify GWLB Target Group uses GENEVE protocol on UDP/6081
aws elbv2 describe-target-groups \\
  --load-balancer-arn "$GWLB_ARN" \\
  --query "TargetGroups[].{Name:TargetGroupName,Proto:Protocol,Port:Port,HealthProto:HealthCheckProtocol,HealthPort:HealthCheckPort}"

# 3. Create GWLB VPC Endpoint in Inspection VPC AZ-a
aws ec2 create-vpc-endpoint \\
  --vpc-id "$INSPECTION_VPC_ID" \\
  --vpc-endpoint-type GatewayLoadBalancer \\
  --service-name "$GWLB_ENDPOINT_SERVICE_NAME" \\
  --subnet-ids "$INSPECTION_GWLBE_SUBNET_A"`
        },
        {
          title: 'Read-Only Verification for Appliance Mode, GWLB Health & PrivateLink Endpoints',
          platform: 'AWS CLI v2 (Read-Only Diagnostics)',
          code: `# Confirm ApplianceModeSupport is enabled on Inspection VPC attachment
aws ec2 describe-transit-gateway-vpc-attachments \\
  --transit-gateway-attachment-ids "$INSPECTION_TGW_ATT_ID" \\
  --query "TransitGatewayVpcAttachments[].{ID:TransitGatewayAttachmentId,State:State,Options:Options}"

# Confirm all NGFW targets report healthy across AZs
aws elbv2 describe-target-health --target-group-arn "$GWLB_TG_ARN"

# Inspect Inspection VPC route tables and PrivateLink interface endpoint state
aws ec2 describe-route-tables --filters Name=vpc-id,Values="$INSPECTION_VPC_ID" \\
  --query "RouteTables[].{RTB:RouteTableId,Subnets:Associations[].SubnetId,Routes:Routes}"
aws ec2 describe-vpc-endpoints --filters Name=vpc-id,Values="$SPOKE_VPC_ID" \\
  --query "VpcEndpoints[].{ID:VpcEndpointId,Type:VpcEndpointType,Service:ServiceName,State:State}"`
        }
      ],
      expected: 'Simulated evidence (no live AWS account queried): `describe-transit-gateway-vpc-attachments` returns `State: available` with `ApplianceModeSupport: enable`. `describe-target-health` lists all firewall targets as `State: healthy` across `us-east-1a` and `us-east-1b`. Inspection VPC TGW subnet route tables point `0.0.0.0/0` to the local-AZ `vpce-...` GWLB endpoint, while `gwlbe` subnet route tables return RFC 1918 traffic (`10.0.0.0/8`) to `tgw-...` and `0.0.0.0/0` to `nat-...`.',
      comparisonTable: {
        title: 'AWS Inspection & Service Connectivity Options',
        headers: ['Service / Pattern', 'Encapsulation / Data Plane', 'Cross-AZ Flow Behavior', 'Primary Use Case'],
        rows: [
          ['TGW + GWLB (Appliance Mode ON)', 'Geneve UDP/6081 to NGFW pool', '5-tuple hash pins both directions to same AZ', 'Auto-scaling stateful NGFW East-West & Egress inspection'],
          ['TGW Inspection WITHOUT Appliance Mode', 'Asymmetric AZ routing across TGW', 'Ingress hits source AZ; return hits dest AZ -> DROP', 'Invalid for stateful firewalls (causes random 50% drops)'],
          ['AWS PrivateLink (Interface Endpoint)', 'AWS Hyperplane ENI -> Producer NLB', 'AZ-local preference; tolerates overlapping CIDRs', 'Private SaaS/internal TCP service exposure without TGW transit'],
          ['Gateway VPC Endpoint (S3 / DynamoDB)', 'Prefix-list route in VPC Route Table', 'Free data processing; bypasses TGW/NAT GW', 'Cost-free high-bandwidth S3/DynamoDB access from private subnets']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Multi-AZ East-West traffic between Spoke-A (AZ1) and Spoke-B (AZ2) drops ~50% of sessions or stalls after TCP SYN.',
          causes: [
            'TGW Inspection VPC attachment has `ApplianceModeSupport=disable` (default), sending SYN to Firewall-AZ1 and SYN-ACK to Firewall-AZ2.',
            'Inspection VPC TGW subnet route table in AZ1 accidentally points to the AZ2 `gwlbe` instead of the local AZ1 `gwlbe`.'
          ],
          resolution: [
            'Run `aws ec2 describe-transit-gateway-vpc-attachments` and enable `ApplianceModeSupport=enable` on the Inspection attachment.',
            'Verify each AZ TGW attachment subnet route table points strictly to its same-AZ `gwlbe` endpoint ID.'
          ]
        },
        {
          symptom: 'All traffic through the Inspection VPC blackholes suddenly despite firewall VMs appearing Running in EC2.',
          causes: [
            'GWLB health checks (TCP/HTTP/HTTPS) failed due to firewall interface Security Group missing health probe rules or NGFW Geneve interface down, causing GWLB to stop forwarding.',
            'Inspection `gwlbe` subnet route table lacks a return route toward `tgw-...` or points `0.0.0.0/0` back to `gwlbe` (loop).'
          ],
          resolution: [
            'Run `aws elbv2 describe-target-health` to verify target status and inspect firewall Geneve UDP/6081 + health probe Security Groups.',
            'Audit `gwlbe` subnet vs TGW subnet route tables separately so traffic leaves `gwlbe` toward `tgw` (RFC 1918) or `natgw` (Internet).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does AWS Gateway Load Balancer (GWLB) use Geneve on UDP/6081 instead of standard TCP/HTTPS load balancing?',
          a: 'Standard load balancers terminate or NAT packets, altering L3/L4 headers. GWLB operates as a transparent Layer 3 bump-in-the-wire: it encapsulates the entire original IP packet inside a Geneve header (UDP/6081) carrying the VPC Endpoint ID and flow cookie. The firewall inspects the inner packet with original source/destination IPs preserved and returns it over Geneve, enabling stateless scaling and multi-tenant isolation on one appliance pool.',
          difficulty: 'Principal'
        },
        {
          q: 'Explain the exact difference between GWLB Endpoint routing and TGW Appliance Mode in guaranteeing stateful symmetry.',
          a: 'TGW Appliance Mode operates at the Transit Gateway layer: it ensures TGW hashes both the forward and return directions of a flow to the SAME Availability Zone of the Inspection VPC. GWLB operates inside that Availability Zone: it hashes the 5-tuple consistently to the SAME firewall instance inside the Auto Scaling target group. You need BOTH to prevent cross-AZ and cross-appliance asymmetric drops.',
          difficulty: 'Principal'
        },
        {
          q: 'When should an architect choose AWS PrivateLink over routing spoke-to-producer traffic through a TGW Inspection VPC?',
          a: 'Choose PrivateLink when exposing a specific TCP/HTTP service (behind an NLB) to partner accounts, SaaS consumers, or overlapping CIDR VPCs where only unidirectional client-to-service access is needed. It eliminates TGW hourly attachment/GB fees, avoids CIDR overlap NAT, and requires zero firewall throughput for pure private PaaS/API access.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Audit TGW Appliance Mode & Inspection VPC Dual-Subnet Route Tables',
        objectives: [
          'Verify `ApplianceModeSupport=enable` and map separate TGW-subnet vs `gwlbe`-subnet route tables.',
          'Trace East-West and Egress packet symmetry across two Availability Zones.'
        ],
        steps: [
          'In a disposable AWS sandbox (or architecture worksheet), inspect a two-AZ Inspection VPC containing TGW subnets, `gwlbe` subnets, and NAT GW subnets.',
          'Run `aws ec2 describe-transit-gateway-vpc-attachments` and confirm `ApplianceModeSupport` state.',
          'Verify that TGW subnet route tables forward `0.0.0.0/0` to their same-AZ `gwlbe`, while `gwlbe` subnet route tables forward RFC 1918 back to `tgw` and `0.0.0.0/0` to same-AZ `natgw`.',
          'Document the exact TGW Route Table bypass rollback step if GWLB targets ever fail health checks.'
        ]
      },
      references: [
        {
          label: 'AWS Transit Gateway VPC Attachments & Appliance Mode Documentation',
          url: 'https://docs.aws.amazon.com/vpc/latest/tgw/tgw-vpc-attachments.html'
        },
        {
          label: 'AWS Gateway Load Balancer (Geneve UDP/6081) Introduction',
          url: 'https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/introduction.html'
        },
        {
          label: 'AWS PrivateLink & VPC Endpoint Services Guide',
          url: 'https://docs.aws.amazon.com/vpc/latest/privatelink/what-is-privatelink.html'
        }
      ]
    }
  );

  // 2. Azure Virtual WAN Secured Hub vs Hub-and-Spoke NVA, ExpressRoute BGP/BFD & Route Server
  addTopic(
    cloud,
    cloudArchCat,
    {
      id: 'azure-vwan-hybrid',
      name: 'Azure Virtual WAN, ExpressRoute & Route Server',
      summary: 'Azure Virtual WAN Secured Hub vs DIY Hub-and-Spoke NVA, ExpressRoute BGP/BFD, Azure Route Server, and forced-tunneling pitfalls.'
    },
    {
      id: 'cloud-azure-vwan-expressroute',
      title: 'Azure Virtual WAN Secured Hub vs Hub-and-Spoke NVA, ExpressRoute BGP/BFD & Route Server',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Compare Azure vWAN Routing Intent vs DIY Hub-and-Spoke NVAs with Azure Route Server, enforce active/active ExpressRoute BFD, and shield GatewaySubnet from forced 0.0.0.0/0 routing loops.',
      tags: ['Azure', 'Virtual WAN', 'Secured Hub', 'ExpressRoute', 'BFD', 'Azure Route Server', 'Forced Tunneling', 'NVA'],
      overview: 'Azure offers two dominant enterprise transit patterns: Microsoft-managed Virtual WAN (vWAN) with Routing Intent / Secured Virtual Hubs, and traditional DIY Hub-and-Spoke VNets running third-party NGFW/SD-WAN NVAs backed by Azure Route Server. Senior architects must choose cleanly between them, engineer ExpressRoute active/active MSEE BGP + BFD failover, and avoid the classic forced-tunneling (`0.0.0.0/0`) traps that break Azure management and Gateway subnets.',
      keyConcepts: [
        {
          term: 'Azure Virtual WAN (vWAN) Secured Hub & Routing Intent',
          detail: 'vWAN provisions a Microsoft-managed hub router scaling multi-Gbps ExpressRoute, S2S VPN, and P2S VPN connections globally. Enabling Routing Intent (`Internet Traffic` and/or `Private Traffic`) automatically programs all spoke VNet and branch routes through Azure Firewall or a SaaS-integrated NVA inside the hub—eliminating manual spoke UDRs.'
        },
        {
          term: 'DIY Hub-and-Spoke NVA + Azure Route Server (ASN 65515)',
          detail: 'When requirements demand full standalone Palo Alto VM-Series / FortiGate / EdgeConnect features inside a user-managed Hub VNet, Azure Route Server acts as a managed dual-instance BGP Route Reflector (`ASN 65515`). NVAs peer via BGP with Route Server so dynamic SD-WAN/branch routes propagate automatically to VNet spokes and ExpressRoute Gateways (`Branch-to-Branch` enabled).'
        },
        {
          term: 'ExpressRoute Dual MSEE Peering & BFD',
          detail: 'Every ExpressRoute circuit delivers two physical connections to redundant MSEE routers (Primary & Secondary VLANs). Enable BFD (`300ms x 3`) on ExpressRoute Private Peering BGP sessions so link/carrier blackouts converge in ~1 second instead of waiting up to 180 seconds for standard BGP Hold Timer expiration.'
        },
        {
          term: 'Forced Tunneling (`0.0.0.0/0`) Traps in Azure',
          detail: 'Advertising `0.0.0.0/0` from on-prem over ExpressRoute or via vWAN Internet Routing Intent intercepts outbound internet traffic from Azure VMs—which immediately breaks Azure VM agent/extensions, Load Balancer external SNAT, or NVA public interfaces unless specific system/UDR exceptions (`Internet` next-hop on NVA untrust NIC, never UDR `0.0.0.0/0` on `GatewaySubnet` or `RouteServerSubnet`) are preserved.'
        }
      ],
      architectureDetails: [
        'vWAN vs DIY Hub-and-Spoke Decision Criterion: Choose vWAN Secured Hub when you need global multi-region transitive hub-to-hub routing, >30 branch IPsec tunnels, native ExpressRoute-to-VPN transit without NVAs, and minimal UDR operational toil. Choose DIY Hub-and-Spoke + Route Server when you require deep custom NVA packet/SSL inspection policies, custom NAT/PBR, or multi-NIC topologies not supported inside a managed vWAN hub.',
        'Route Server Prefix & Next-Hop Limits: Azure Route Server supports up to 1,000 learned routes per peer (and 4,000 routes per VNet effective route table limit via ExpressRoute). Summarize branch prefixes at your SD-WAN/NVA before advertising to Route Server (`10.x.0.0/16`) and verify `Branch-to-Branch` (`--allow-branch-to-branch-traffic true`) is enabled if ExpressRoute must talk to SD-WAN NVAs via Route Server.',
        'Preconditions Before Route Intent or Route Server Changes: Snapshot current Effective Routes (`az network nic show-effective-route-table`) across representative spoke VMs and ExpressRoute learned routes (`az network express-route list-route-tables`), verify ExpressRoute Gateway SKU supports BFD/FastPath if enabled, and confirm `GatewaySubnet` has NO `0.0.0.0/0` User-Defined Route attached.',
        'Operational Risk Warning: Applying a Route Table with `0.0.0.0/0 -> NVA` onto `GatewaySubnet` or `RouteServerSubnet` disrupts Azure ExpressRoute/VPN Gateway control-plane communication and triggers immediate tunnel/circuit outages. Likewise, enabling vWAN Routing Intent globally rewrites spoke effective routes immediately across all connected VNets in that hub.',
        'Deterministic Rollback Procedure: (1) If vWAN Routing Intent breaks workload egress or PaaS health probes, disable or scope Routing Intent policies (`az network vhub routing-intent delete` or remove the specific Private/Internet policy) to restore direct hub forwarding; (2) On DIY Route Server hubs, withdraw the `0.0.0.0/0` or specific prefix advertisement from the NVA BGP export policy (or detach the spoke UDR table) and re-verify `az network nic show-effective-route-table`.'
      ],
      cliConfigs: [
        {
          title: 'Configure Azure Route Server Branch-to-Branch & vWAN Routing Intent Pattern',
          platform: 'Azure CLI 2.x (Hub & vWAN Provisioning)',
          code: `# 1. DIY Hub VNet: Enable Branch-to-Branch transit on Azure Route Server (ASN 65515)
az network routeserver update \\
  --name "RS-HUB-EASTUS" \\
  --resource-group "$RG_NET" \\
  --allow-b2b-traffic true

# 2. Peer third-party NVA / SD-WAN appliance with Azure Route Server
az network routeserver peering create \\
  --name "NVA-FW-01" \\
  --routeserver "RS-HUB-EASTUS" \\
  --resource-group "$RG_NET" \\
  --peer-ip 10.0.2.10 \\
  --peer-asn 65010

# 3. vWAN Secured Hub: Inspect / Configure Routing Intent toward Azure Firewall
az network vhub routing-intent show \\
  --name "RH-INTENT-EASTUS" \\
  --vhub "VHUB-EASTUS" \\
  --resource-group "$RG_NET"`
        },
        {
          title: 'Read-Only Verification: Effective NIC Routes, Route Server Peers & ExpressRoute Tables',
          platform: 'Azure CLI 2.x (Read-Only Diagnostics)',
          code: `# Inspect effective SDN routes seen by a spoke workload NIC (proves UDR vs BGP vs System routes)
az network nic show-effective-route-table \\
  --resource-group "$RG_APP" \\
  --name "app-vm-01-nic" -o table

# Verify BGP routes learned by Azure Route Server from NVA and ExpressRoute
az network routeserver peering list-learned-routes \\
  --name "NVA-FW-01" \\
  --routeserver "RS-HUB-EASTUS" \\
  --resource-group "$RG_NET" -o table

# Verify ExpressRoute MSEE primary/secondary BGP learned routes
az network express-route list-route-tables \\
  --resource-group "$RG_NET" \\
  --name "ER-CIRCUIT-01" \\
  --path Primary \\
  --peering-name AzurePrivatePeering -o table`
        }
      ],
      expected: 'Simulated evidence (no live Azure tenant queried): `routeserver peering list-learned-routes` shows `NVA-FW-01` BGP prefixes (e.g., `10.50.0.0/16`) active with Route Server ASN 65515 propagating them into spoke NICs. `nic show-effective-route-table` on `app-vm-01-nic` displays `Next Hop Type: VirtualNetworkGateway` or `VirtualAppliance` cleanly without `0.0.0.0/0` blackholes on `GatewaySubnet`, and `express-route list-route-tables` confirms balanced prefixes across Primary and Secondary MSEE paths.',
      comparisonTable: {
        title: 'Azure Virtual WAN Secured Hub vs DIY Hub-and-Spoke NVA',
        headers: ['Architecture Dimension', 'Azure Virtual WAN (Secured Hub)', 'DIY Hub VNet + Azure Route Server + NVA'],
        rows: [
          ['Transit Management', 'Microsoft-managed global hub mesh + Routing Intent', 'Customer-managed Hub VNet peering, UDRs & Route Server'],
          ['ExpressRoute to VPN Transit', 'Built-in automatically between vWAN gateways', 'Requires Route Server + NVA/Branch-to-Branch BGP transit'],
          ['Dynamic NVA BGP Learning', 'Integrated Secured Hub partners / Azure Firewall', 'Azure Route Server (ASN 65515) peers eBGP with NVAs'],
          ['Custom Inspection / NAT Control', 'Constrained to Azure Firewall or vWAN-supported NVAs', 'Full native VM-Series / FortiGate CLI, NAT & PBR freedom'],
          ['Forced Tunneling Safety', 'Handled via vWAN Routing Intent policies', 'Strict rule: NEVER put 0.0.0.0/0 UDR on GatewaySubnet / RouteServerSubnet']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ExpressRoute circuit and S2S/SD-WAN NVA are both UP in the Hub VNet, but on-prem users behind ExpressRoute cannot reach branch subnets behind the SD-WAN NVA.',
          causes: [
            'Azure Route Server `AllowBranchToBranchTraffic` is disabled (`false`), blocking route exchange between ExpressRoute Gateway and the NVA.',
            'NVA is not advertising its SD-WAN prefixes via BGP to both Route Server VIPs, or `GatewaySubnet` UDRs conflict with BGP next-hops.'
          ],
          resolution: [
            'Enable `--allow-b2b-traffic true` on Azure Route Server and confirm peering to BOTH Route Server IP addresses in the `RouteServerSubnet`.',
            'Verify learned/advertised routes via `az network routeserver peering list-learned-routes` and `list-advertised-routes`.'
          ]
        },
        {
          symptom: 'After advertising `0.0.0.0/0` from on-prem over ExpressRoute (forced tunneling), Azure VMs lose outbound internet/PaaS access or VM extensions fail, and NVA public management disconnects.',
          causes: [
            'BGP `0.0.0.0/0` propagated onto workload subnets and/or NVA untrust NIC, overriding Azure system `Internet` default route—sending return traffic for public IPs back over ExpressRoute asymmetrically.',
            'A UDR table was mistakenly associated with `GatewaySubnet` or `RouteServerSubnet`.'
          ],
          resolution: [
            'Attach a UDR (`0.0.0.0/0 -> Internet`) explicitly to the NVA external/untrust subnet and disable BGP route propagation (`disable-bgp-route-propagation`) where needed on untrust/management NICs.',
            'Immediately remove any custom Route Table from `GatewaySubnet` and `RouteServerSubnet`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can advertising `0.0.0.0/0` via ExpressRoute BGP break an Azure Hub NVA’s own public internet/management connectivity?',
          a: 'ExpressRoute BGP propagates `0.0.0.0/0` to all subnets in peered VNets by default, overriding Azure’s default `Internet` system route. If the NVA’s external/untrust subnet inherits that BGP `0.0.0.0/0` route pointing toward ExpressRoute, packets arriving from the public internet to the NVA’s Public IP try to return via ExpressRoute (asymmetric drop). You must attach a Route Table with `disable-bgp-route-propagation` and explicit `0.0.0.0/0 -> Internet` on the NVA untrust subnet.',
          difficulty: 'Principal'
        },
        {
          q: 'Why is BFD recommended on Azure ExpressRoute Private Peering BGP sessions?',
          a: 'Standard eBGP over ExpressRoute relies on 60-second keepalive / 180-second hold timers (or 30/90s), meaning a silent fiber/carrier failure on the Primary MSEE path can blackhole traffic for up to 3 minutes before BGP times out. ExpressRoute supports BFD (`300ms x 3`), detecting dataplane loss in under 1 second and immediately failing over to the redundant Secondary MSEE path.',
          difficulty: 'Senior'
        },
        {
          q: 'When would you still deploy a DIY Hub VNet with Azure Route Server instead of Azure Virtual WAN Secured Hub?',
          a: 'Use DIY Hub + Route Server when you need full native NGFW/SD-WAN capabilities (complex custom NAT, PBR, dual-ISP active/active IPsec termination, non-vWAN-certified virtual appliances, or multi-NIC inspection layouts) that are constrained inside a managed Virtual WAN hub.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Validate Azure Effective Routes, Route Server B2B & Forced-Tunneling Exceptions',
        objectives: [
          'Inspect `az network nic show-effective-route-table` to verify longest-prefix-match and BGP vs UDR precedence.',
          'Validate safe Route Server B2B peering without attaching UDRs to `GatewaySubnet`.'
        ],
        steps: [
          'In an Azure sandbox Hub VNet containing `GatewaySubnet` and `RouteServerSubnet`, verify zero Route Tables are attached to both infrastructure subnets.',
          'Enable `--allow-b2b-traffic true` on Route Server and inspect `list-learned-routes` from a test NVA BGP peer.',
          'Compare `nic show-effective-route-table` on a workload subnet before and after disabling BGP route propagation with a `0.0.0.0/0 -> VirtualAppliance` UDR.',
          'Document the rollback command (`az network vhub routing-intent delete` or UDR disassociation) if asymmetric return occurs.'
        ]
      },
      references: [
        {
          label: 'Azure Virtual WAN Architecture Overview',
          url: 'https://learn.microsoft.com/en-us/azure/virtual-wan/virtual-wan-about'
        },
        {
          label: 'Azure Virtual WAN Routing Intent & Routing Policies',
          url: 'https://learn.microsoft.com/en-us/azure/virtual-wan/how-to-routing-policies'
        },
        {
          label: 'Azure ExpressRoute Architecture & Redundancy',
          url: 'https://learn.microsoft.com/en-us/azure/expressroute/expressroute-introduction'
        },
        {
          label: 'Azure Route Server Overview',
          url: 'https://learn.microsoft.com/en-us/azure/route-server/overview'
        }
      ]
    }
  );

  // 3. Multicloud Hybrid Routing, Overlapping CIDR NAT, Split-DNS & FinOps
  addTopic(
    cloud,
    cloudArchCat,
    {
      id: 'multicloud-dns-finops',
      name: 'Multicloud Hybrid Routing, Split-DNS & FinOps',
      summary: 'AWS + Azure hybrid interconnect routing, overlapping CIDR NAT strategies, Route 53/Azure Private Resolver split-DNS, and cloud egress FinOps.'
    },
    {
      id: 'cloud-multicloud-hybrid-dns',
      title: 'Multicloud AWS + Azure Hybrid Routing, Overlapping CIDR NAT, Split-DNS & FinOps',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Interconnect AWS and Azure cleanly with Private NAT for overlapping M&A CIDRs, loop-free Route 53 + Azure DNS Private Resolver forwarding, and cross-AZ egress FinOps controls.',
      tags: ['Multicloud', 'AWS', 'Azure', 'Route 53 Resolver', 'Azure Private Resolver', 'Overlapping CIDR', 'Private NAT', 'FinOps'],
      overview: 'Modern enterprises routinely split workloads across AWS and Azure—requiring deterministic BGP interconnectivity (colocation routers or encrypted cloud-to-cloud IPsec), clean resolution of overlapping M&A CIDRs, loop-free bidirectional Split-DNS between Route 53 Resolver and Azure DNS Private Resolver, and architectural discipline against hidden cross-AZ and NAT/egress data-transfer charges.',
      keyConcepts: [
        {
          term: 'AWS + Azure Hybrid Interconnect (Colocation Carrier vs IPsec)',
          detail: 'High-throughput low-latency workloads interconnect via carrier exchanges (Equinix Fabric / Megaport Cloud Router) bridging AWS Direct Connect Transit VIFs and Azure ExpressRoute Private Peering via dual-homed virtual routers. Low-volume workloads use redundant BGP-over-IPsec tunnels between AWS TGW VPN and Azure VPN Gateway.'
        },
        {
          term: 'Overlapping CIDR Mitigation (Private NAT, Twice-NAT & PrivateLink)',
          detail: 'When acquisitions create overlapping RFC 1918 blocks (e.g., two `10.20.0.0/16` VPCs/VNets), avoid full-mesh L3 transit. Solve via: (1) AWS Private NAT Gateway (`connectivity_type=private`) translating into a non-overlapping RFC 6598/1918 transit range, (2) NVA/Azure Twice-NAT at the interconnect boundary, or (3) AWS PrivateLink / Azure Private Endpoint for L4 TCP APIs.'
        },
        {
          term: 'Route 53 Resolver + Azure DNS Private Resolver Split-DNS',
          detail: 'Replace fragile VM-based BIND/AD forwarders in cloud hubs with native Route 53 Resolver Inbound/Outbound Endpoints (AWS) and Azure DNS Private Resolver Inbound/Outbound Endpoints (Azure). Delegate strict non-overlapping DNS namespaces (`aws.corp.internal` vs `az.corp.internal` vs `onprem.corp`) to prevent forwarding loops.'
        },
        {
          term: 'Cloud Network Egress FinOps (Data Transfer Traps)',
          detail: 'Cloud networking bills heavily per GB: NAT Gateway processing (~$0.045/GB) + Internet Egress (~$0.09/GB), cross-AZ TGW/peering data charges (~$0.01–$0.02/GB each way), and Direct Connect/ExpressRoute Metered egress. Using S3/DynamoDB Gateway VPC Endpoints ($0.00/GB), AZ-local affinity, and PrivateLink slashes monthly bills without sacrificing security.'
        }
      ],
      architectureDetails: [
        'Loop-Free Multicloud Split-DNS Pattern: On-prem AD/Infoblox forwards `*.aws.corp.internal` and `*.amazonaws.com` PrivateLink records to AWS Route 53 Inbound Endpoint IPs, and forwards `*.az.corp.internal` + `privatelink.*.windows.net` to Azure DNS Private Resolver Inbound Endpoint IP. AWS Outbound Resolver Rules forward `*.az.corp.internal` -> Azure Inbound; Azure Outbound Forwarding Ruleset forwards `*.aws.corp.internal` -> AWS Inbound. NEVER forward the same root zone (`corp.internal`) mutually between both clouds!',
        'Overlapping CIDR Twice-NAT Design: Assign each overlapping entity a unique non-overlapping CGNAT transit CIDR (`100.64.10.0/24` for Entity-A, `100.64.20.0/24` for Entity-B) inside NetBox IPAM. Translate source AND destination at the transit/interconnect firewall or AWS Private NAT Gateway so neither core TGW nor Azure vWAN ever imports colliding `10.20.0.0/16` prefixes.',
        'Preconditions Before Multicloud DNS or BGP Changes: Export existing Route 53 Resolver rules (`aws route53resolver list-resolver-rules`) and Azure DNS Forwarding Rulesets (`az dns-resolver forwarding-rule list`), verify UDP/TCP port 53 permits across Security Groups / NSGs / NGFW Conduits between Inbound and Outbound resolver subnets, and verify zero overlapping DNS forwarding domain suffixes.',
        'Operational Risk Warning: Creating circular conditional forwarding rules across AWS, Azure, and on-prem causes exponential DNS query storms within seconds—exhausting Route 53 ENI QPS limits (10,000 QPS/ENI) and crashing resolver availability across all linked VPCs/VNets.',
        'Deterministic Rollback Procedure: (1) If DNS resolution fails or query loops spike after adding a forwarding rule, immediately disassociate the new Resolver Rule from the VPC (`aws route53resolver disassociate-resolver-rule`) or unlink/disable the Azure DNS Forwarding Ruleset; (2) Flush resolver/client caches and verify baseline `dig` responses against each Inbound Endpoint directly before re-testing.'
      ],
      cliConfigs: [
        {
          title: 'AWS Route 53 Resolver & Azure DNS Private Resolver Inspection / Rule Setup',
          platform: 'AWS CLI v2 & Azure CLI 2.x (Multicloud DNS)',
          code: `# --- AWS: Create Route 53 Outbound Forwarding Rule for Azure Private Zone ---
aws route53resolver create-resolver-rule \\
  --creator-request-id "fwd-az-corp-2026" \\
  --name "FWD-TO-AZURE-CORP" \\
  --rule-type FORWARD \\
  --domain-name "az.corp.internal." \\
  --resolver-endpoint-id "$R53_OUTBOUND_EP_ID" \\
  --target-ips Ip=10.110.0.4,Port=53

# --- AWS: Create Private NAT Gateway for Overlapping CIDR Transit ---
aws ec2 create-nat-gateway \\
  --subnet-id "$TRANSIT_NON_OVERLAP_SUBNET_ID" \\
  --connectivity-type private

# --- Azure: Inspect DNS Private Resolver Inbound & Outbound Endpoints ---
az dns-resolver inbound-endpoint list \\
  --dns-resolver-name "AZ-PRIV-RESOLVER" \\
  --resource-group "$RG_DNS" -o table
az dns-resolver forwarding-rule list \\
  --ruleset-name "FWD-RULESET-HUB" \\
  --resource-group "$RG_DNS" -o table`
        },
        {
          title: 'Cross-Cloud Split-DNS Validation & AWS Gateway Endpoint FinOps Audit',
          platform: 'BIND dig & Cloud CLI (Read-Only Verification)',
          code: `# 1. Query AWS Inbound Endpoint directly vs Azure Inbound Endpoint directly
dig @10.100.0.10 app.aws.corp.internal A +noall +answer
dig @10.110.0.4 api.az.corp.internal A +noall +answer
dig @10.110.0.4 stacct.blob.core.windows.net A +noall +answer

# 2. Verify AWS Route 53 Resolver rules & VPC associations
aws route53resolver list-resolver-rules \\
  --query "ResolverRules[].{ID:Id,Domain:DomainName,Type:RuleType,Status:Status}"

# 3. FinOps Audit: Verify S3/DynamoDB use Gateway Endpoints (zero $/GB processing) rather than NAT GW
aws ec2 describe-vpc-endpoints \\
  --filters Name=vpc-endpoint-type,Values=Gateway \\
  --query "VpcEndpoints[].{ID:VpcEndpointId,VPC:VpcId,Service:ServiceName,RouteTables:RouteTableIds}"`
        }
      ],
      expected: 'Simulated evidence (no live cloud resolvers queried): `dig @10.100.0.10 app.aws.corp.internal` returns its private AWS IP (`10.100.12.25`), while `dig @10.110.0.4 stacct.blob.core.windows.net` resolves the CNAME chain to `stacct.privatelink.blob.core.windows.net` (`10.110.4.18`). `list-resolver-rules` confirms distinct non-overlapping suffixes (`az.corp.internal.` vs `aws.corp.internal.`), and `describe-vpc-endpoints` confirms Gateway endpoints attached to private route tables so S3 traffic avoids NAT Gateway per-GB processing.',
      comparisonTable: {
        title: 'Multicloud Overlapping CIDR & Egress FinOps Tradeoffs',
        headers: ['Challenge', 'Recommended Pattern', 'Avoid This Anti-Pattern', 'Cost / Operational Impact'],
        rows: [
          ['Overlapping RFC 1918 CIDRs (API)', 'AWS PrivateLink / Azure Private Endpoint', 'Exposing internal APIs over public internet', 'Zero L3 routing collision; clean consumer ENI'],
          ['Overlapping CIDRs (L3 Legacy)', 'AWS Private NAT GW / NVA Twice-NAT (RFC 6598)', 'Advertising duplicate /16 into TGW or vWAN', 'Prevents global routing blackholes during M&A'],
          ['Cross-Cloud Private DNS', 'Route 53 Resolver + Azure Private Resolver (Child Domains)', 'Mutual forwarding of shared root domain', 'Zero DNS loops; replaces VM DNS forwarder patching'],
          ['S3 / Blob High-Volume Traffic', 'VPC Gateway Endpoint (S3) / Azure Service & Private Endpoint', 'Routing S3/Blob through NAT Gateway / Firewall', 'Eliminates $0.045/GB NAT processing + inspection load']
        ]
      },
      troubleshooting: [
        {
          symptom: 'AWS workloads can resolve `app.aws.corp.internal`, and direct `dig` to Azure Inbound Endpoint (`10.110.0.4`) works, yet AWS workloads receive `SERVFAIL` or NXDOMAIN for `api.az.corp.internal`.',
          causes: [
            'The Route 53 Outbound Resolver Rule for `az.corp.internal.` is not associated with the workload VPC, or Security Group/TGW/NGFW blocks TCP/UDP 53 from the R53 Outbound ENIs (`10.100.0.x`) to Azure Inbound (`10.110.0.4`).',
            'Azure Private DNS Zone `az.corp.internal` is not linked to the VNet hosting the Azure DNS Private Resolver.'
          ],
          resolution: [
            'Verify VPC association with `aws route53resolver list-resolver-rule-associations` and test UDP+TCP 53 reachability across the hybrid firewall.',
            'Confirm the Private DNS Zone virtual network link in Azure includes the resolver VNet.'
          ]
        },
        {
          symptom: 'Monthly AWS/Azure networking bill spikes unexpectedly after centralizing S3/Storage and cross-AZ microservices through a hub.',
          causes: [
            'Private subnets route S3/DynamoDB traffic through NAT Gateways or Inspection VPC NGFWs instead of free S3/DynamoDB Gateway VPC Endpoints.',
            'Cross-AZ TGW/vWAN data processing charges apply when app tiers in AZ-a call database replicas in AZ-b through a central hub.'
          ],
          resolution: [
            'Attach S3 & DynamoDB Gateway VPC Endpoints (`$0/GB`) directly to spoke private route tables.',
            'Enable AZ-local routing preferences / topology-aware endpoints and audit VPC Flow Logs + Cost Explorer by `DataTransfer-Regional-Bytes` and `NatGateway-Bytes`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How do you prevent a DNS forwarding loop when interconnecting AWS Route 53 Resolver and Azure DNS Private Resolver?',
          a: 'Never configure mutual forwarding rules for the same parent domain (e.g., `corp.internal`) pointing at each other. Instead, split authoritative namespaces into non-overlapping child zones (`aws.corp.internal` hosted in AWS Private Hosted Zones, `az.corp.internal` hosted in Azure Private DNS Zones, `ad.corp.internal` on-prem). Each resolver only forwards child zones it does not own toward the owning cloud Inbound Endpoint.',
          difficulty: 'Principal'
        },
        {
          q: 'You acquire a company using `10.50.0.0/16`, which collides with your AWS Production VPC. How do you integrate workloads without re-IPing?',
          a: 'Do not attach the colliding `10.50.0.0/16` directly into your main Transit Gateway route table. For TCP/HTTPS APIs, publish services via AWS PrivateLink (Interface Endpoints), which natively hides CIDR overlap. For full L3 legacy traffic, insert an AWS Private NAT Gateway or transit NGFW performing Twice-NAT between `10.50.0.0/16` and unique non-overlapping RFC 6598 (`100.64.x.x`) addresses.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can adding an S3 Gateway VPC Endpoint dramatically cut AWS Transit Gateway and NAT Gateway bills?',
          a: 'Without a Gateway VPC Endpoint, private instances accessing S3 follow `0.0.0.0/0` through NAT Gateways ($0.045/GB processing) or across Transit Gateway ($0.02/GB) to a centralized Inspection VPC. A Gateway VPC Endpoint injects a free AWS prefix-list route directly into the VPC route table with zero hourly fee and zero per-GB data processing cost.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Architect Loop-Free Multicloud Split-DNS & Overlapping CIDR NAT Table',
        objectives: [
          'Map exact Route 53 Resolver and Azure DNS Private Resolver Inbound/Outbound rules across distinct subdomains.',
          'Design a non-overlapping RFC 6598 Twice-NAT / Private NAT addressing matrix and S3 FinOps optimization.'
        ],
        steps: [
          'Draw a 3-domain DNS matrix (`aws.corp.internal`, `az.corp.internal`, `onprem.corp`) showing exact Inbound/Outbound endpoint IPs and verifying zero cyclic forwarding paths.',
          'Verify `aws route53resolver list-resolver-rules` and `az dns-resolver forwarding-rule list` syntax in a sandbox or worksheet.',
          'Audit a sample VPC route table and add an S3 Gateway Endpoint route ahead of `0.0.0.0/0 -> NAT/TGW`.',
          'Document the immediate rule-disassociation rollback step if recursive query storms occur.'
        ]
      },
      references: [
        {
          label: 'AWS Route 53 Resolver Endpoints & Forwarding Rules',
          url: 'https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html'
        },
        {
          label: 'Azure DNS Private Resolver Overview',
          url: 'https://learn.microsoft.com/en-us/azure/dns/dns-private-resolver-overview'
        },
        {
          label: 'AWS Transit Gateway Architecture & Cost Considerations',
          url: 'https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html'
        }
      ]
    }
  );

  // ===========================================================================
  // PART 2: HPE ARUBA NETWORKING (2 Topics)
  // ===========================================================================
  const aruba = vendors.find(v => v.id === 'aruba');

  // 4. HPE Aruba EdgeConnect / Silver Peak SD-WAN
  addTopic(
    aruba,
    {
      id: 'aruba-sdwan',
      name: 'Aruba EdgeConnect SD-WAN (Silver Peak)',
      icon: '🌐',
      summary: 'HPE Aruba Networking EdgeConnect Enterprise SD-WAN: Business Intent Overlays, Path Conditioning (FEC/POC), Orchestrator & Internet/SaaS Breakout.'
    },
    {
      id: 'edgeconnect-architecture',
      name: 'Business Intent Overlays, Path Conditioning & Breakout',
      summary: 'EdgeConnect VXOA/ECOS overlay architecture, Forward Error Correction (FEC), Packet Order Correction (POC), Orchestrator templates, and SSE breakout.'
    },
    {
      id: 'aruba-edgeconnect-sdwan',
      title: 'HPE Aruba EdgeConnect SD-WAN: Business Intent Overlays, Path Conditioning (FEC/POC) & Breakout',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Design EdgeConnect Business Intent Overlays combining MPLS/broadband/5G bonding, FEC/POC Path Conditioning tuning, Orchestrator templates, and deterministic SSE local breakout.',
      tags: ['Aruba EdgeConnect', 'Silver Peak', 'SD-WAN', 'Business Intent Overlay', 'Path Conditioning', 'FEC', 'POC', 'Orchestrator'],
      overview: 'HPE Aruba Networking EdgeConnect Enterprise (formerly Silver Peak) decouples application SLA policy from physical WAN circuits using top-down Business Intent Overlays (BIOs) managed by Aruba Orchestrator. Its signature differentiator—Path Conditioning—pairs Forward Error Correction (FEC) with Packet Order Correction (POC) to deliver private-line resilience across noisy broadband and 5G links, alongside automated local Internet/SaaS breakout and SSE cloud-security chaining.',
      keyConcepts: [
        {
          term: 'Business Intent Overlays (BIOs)',
          detail: 'Logical virtual overlays (e.g., `RealTime-Voice`, `Critical-App`, `Bulk-Transfer`, `Guest`) binding application ACLs/DPI classification to topology (Full Mesh, Hub-and-Spoke, Regional), underlay circuit labels (`MPLS`, `INET-1`, `LTE`), Link Bonding Policy, QoS, and breakout preferences.'
        },
        {
          term: 'Link Bonding Policies (High Availability vs High Quality vs High Throughput)',
          detail: '`High Availability` (for Voice/Video) activates **1:1 FEC**, sending payload on the primary tunnel and XOR parity on a secondary underlay (100% bandwidth overhead, surviving full circuit loss cleanly). `High Quality` (default enterprise data) uses **Adaptive FEC** (2%–20% dynamic parity only when loss appears). `High Throughput` aggregates bandwidth with minimal/no FEC.'
        },
        {
          term: 'Forward Error Correction (FEC) & Pre-FEC vs Post-FEC Loss',
          detail: 'FEC appends XOR parity packets so the receiving EdgeConnect reconstructs dropped frames instantaneously without waiting for TCP slow-start/retransmission. Orchestrator tracks **Pre-FEC Loss %** (raw ISP degradation) separately from **Post-FEC Loss %** (what the application actually experiences).'
        },
        {
          term: 'Packet Order Correction (POC)',
          detail: 'When packets stripe across bonded tunnels with unequal latency (e.g., 15ms MPLS + 40ms Broadband), frames arrive out of order—triggering TCP spurious triple-duplicate-ACK retransmissions. POC resequences frames cleanly at the receiver before LAN handoff.'
        },
        {
          term: 'Aruba Orchestrator Templates & Local Internet / SSE Breakout',
          detail: 'Orchestrator uses Interface Labels, Route Labels, Deployment Profiles, and BIOs to push policies across hundreds of branches. Local Internet Breakout routes trusted SaaS (M365/Zoom) or untrusted web (via Zscaler/Netskope/Prisma IPsec/GRE service chaining) directly out branch broadband using automated DNS/synthetic SLA probing.'
        }
      ],
      architectureDetails: [
        'Underlay Tunnel Architecture: EdgeConnect builds encrypted IPsec/UDP overlay tunnels between every participating peer per Interface Label (`MPLS-to-MPLS`, `INET1-to-INET1`, `INET1-to-INET2` cross-connect). Path quality (latency, jitter, Pre-FEC loss) is continuously measured on every tunnel via lightweight probes inside the data plane.',
        '1:1 FEC Bandwidth Sizing Trap: Placing high-volume bulk traffic or SMB file transfers into a `High Availability` BIO with 1:1 FEC consumes 2x WAN throughput (50% effective capacity) across two circuits. Restrict `High Availability` strictly to low-bandwidth, loss-intolerant Real-Time Voice/Video/VDI traffic, and map ERP/transactional apps to `High Quality` (Adaptive FEC).',
        'Preconditions Before Modifying BIOs or Orchestrator Templates: Take an Orchestrator backup / appliance configuration checkpoint, verify Interface Labels and Deployment Profiles match physical WAN speeds/duplex (`show health`, `show orchestrator status`), and validate changes on a single non-critical Canary branch group before applying globally.',
        'Operational Risk Warning: Pushing an altered BIO Link Bonding Policy, Interface Label, or Breakout ACL across an entire Orchestrator Group immediately modifies forwarding and tunnel bonding for every branch in that template—and asymmetric local breakout (outbound via branch broadband while return comes via DC MPLS) breaks stateful firewalls and SSE proxies.',
        'Deterministic Rollback Procedure: (1) In Aruba Orchestrator, revert the modified BIO/Template to the pre-change revision or detach the Canary site back to its baseline BIO priority order; (2) Confirm Orchestrator push completes (`show orchestrator status` In Sync); (3) Verify active flows re-anchor cleanly with `show flow` and `show tunnels` / `show interfaces tunnel summary`.'
      ],
      cliConfigs: [
        {
          title: 'EdgeConnect VXOA Operational Diagnostics (Tunnels, Flows, Routes & Health)',
          platform: 'HPE Aruba EdgeConnect CLI (Privileged EXEC)',
          code: `# 1. Verify Orchestrator connectivity, appliance health & active alarms
show orchestrator status
show health
show alarms active

# 2. Verify bonded overlay tunnels and interface tunnel summary
show interfaces tunnel HQ-HUB1-INET1 summary
show routes

# 3. Inspect live flows mapped to Business Intent Overlays (BIOs) and breakout state
show flow`
        },
        {
          title: 'Aruba Orchestrator REST API Verification for Overlays, Tunnels & Health',
          platform: 'Aruba Orchestrator REST API (Read-Only)',
          code: `# 1. Fetch Business Intent Overlays (BIO) definitions & link bonding policies
curl -s -b cookies.txt -X GET "https://orchestrator.corp.local/gms/rest/overlays" \\
  -H "Accept: application/json"

# 2. Query tunnel states & Pre-FEC / Post-FEC telemetry for a target appliance
curl -s -b cookies.txt -X GET "https://orchestrator.corp.local/gms/rest/tunnels2/passThrough?nePk=10.NE" \\
  -H "Accept: application/json"

# 3. Fetch appliance summary health state
curl -s -b cookies.txt -X GET "https://orchestrator.corp.local/gms/rest/appliance/health?nePk=10.NE" \\
  -H "Accept: application/json"`
        }
      ],
      expected: 'Simulated evidence (no live EdgeConnect appliance queried): `show orchestrator status` reports `Connected / In Sync`. `show interfaces tunnel HQ-HUB1-INET1 summary` shows underlay tunnels UP with low Post-FEC loss (`0.00%`) despite simulated `1.8%` Pre-FEC ISP loss on `INET1` (reconstructed via Adaptive/1:1 FEC). `show flow` confirms voice RTP streams bound to `RealTime-Voice` BIO and M365 traffic breaking out cleanly via local `INET1`.',
      comparisonTable: {
        title: 'EdgeConnect Business Intent Overlay Link Bonding Policies',
        headers: ['Link Bonding Policy', 'FEC Mechanism & Overhead', 'Packet Order Correction (POC)', 'Target Application Overlay'],
        rows: [
          ['High Availability', '1:1 constant XOR parity across 2 links (100% overhead; falls back to <=1:5 on 1 link)', 'Active across bonded links', 'VoIP, Video Conferencing, Real-Time VDI'],
          ['High Quality', 'Adaptive FEC (2% to 20% parity triggered dynamically on loss)', 'Active to prevent spurious TCP dup-ACKs', 'ERP, POS, Critical Business Apps'],
          ['High Throughput', 'Minimal/Adaptive low-overhead FEC; aggressive link aggregation', 'Active across disparate WAN latencies', 'Large File Transfers, Backups, Replications'],
          ['High Efficiency', 'Lowest overhead; prefers lowest-cost / primary clean path', 'Active when bonding', 'General Corporate Web & Best-Effort Traffic']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Users report voice clipping or sluggish ERP performance despite Orchestrator showing "Green" Post-FEC overlay status.',
          causes: [
            'Underlying ISP circuit has severe Pre-FEC packet loss (>5–10%) masked partially by FEC, or WAN interface bandwidth shaping (`max-bw`) in Deployment Profile is set higher than true ISP CIR—causing ISP policing drops.',
            'Bulk traffic or high-volume SMB was mistakenly placed into a `High Availability` (1:1 FEC) BIO, saturating WAN bandwidth with 100% parity overhead.'
          ],
          resolution: [
            'Compare **Pre-FEC Loss %** vs **Post-FEC Loss %** in Orchestrator Tunnel Monitoring (`show alarms active`, `GET /gms/rest/tunnels2/passThrough`) to detect failing ISP circuits early.',
            'Verify Deployment Profile WAN bandwidth caps match 90–95% of true ISP CIR and move bulk flows to `High Quality` or `High Throughput` BIOs.'
          ]
        },
        {
          symptom: 'Local SaaS / SSE Internet Breakout traffic disconnects randomly or fails TLS inspection.',
          causes: [
            'Asymmetric routing: branch sends traffic out local broadband while cloud SaaS/SSE return path (or internal DC proxy) routes via MPLS.',
            'Branch breakout SLA probe failed or `Source NAT` was omitted on the broadband WAN interface label.'
          ],
          resolution: [
            'Verify Source NAT is enabled on public WAN labels in the Deployment Profile and confirm consistent symmetric IPsec/GRE peering to the SSE cloud POP.',
            'Inspect `show flow` and `show routes` on the branch EdgeConnect to confirm deterministic local breakout matching.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does EdgeConnect Forward Error Correction (FEC) improve TCP and VoIP performance differently from standard SD-WAN packet duplication?',
          a: 'While EdgeConnect `High Availability` mode can send 1:1 parity across two links (similar in resilience to duplication), `High Quality` mode uses Adaptive FEC—calculating XOR parity packets dynamically (2%–20% overhead) only when packet loss occurs. The receiving EdgeConnect reconstructs dropped packets immediately without wasting 100% bandwidth continuously and without waiting for slow TCP retransmissions.',
          difficulty: 'Principal'
        },
        {
          q: 'Why is Packet Order Correction (POC) essential whenever bonding an MPLS circuit (15ms RTT) with a Broadband circuit (45ms RTT)?',
          a: 'Per-packet load balancing across links with a 30ms latency delta delivers later packets ahead of earlier packets. Native TCP stacks interpret 3 out-of-order arrivals as packet loss (triple duplicate ACK), triggering false congestion-window cuts and retransmissions. EdgeConnect POC resequences packets at the receiving appliance before LAN delivery, keeping TCP throughput smooth.',
          difficulty: 'Senior'
        },
        {
          q: 'Why must operations teams monitor Pre-FEC Loss separately from Post-FEC Loss in Aruba Orchestrator?',
          a: 'Post-FEC Loss measures what the end-user application experiences after Path Conditioning repairs drops, so applications may stay healthy while an ISP circuit is actively degrading. Monitoring Pre-FEC Loss reveals early-stage carrier brownouts (e.g., 3% raw ISP loss) before the circuit collapses completely beyond FEC recovery capacity.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Design Business Intent Overlays & Verify Path Conditioning Telemetry',
        objectives: [
          'Map Voice, ERP, and Bulk traffic into distinct BIO Link Bonding Policies with accurate bandwidth sizing.',
          'Validate Pre-FEC vs Post-FEC loss behavior and Orchestrator API queries.'
        ],
        steps: [
          'Define a 3-overlay matrix (`RealTime-Voice`, `Critical-ERP`, `Bulk-Default`) across dual WAN circuits (`MPLS` 50 Mbps + `INET` 200 Mbps) calculating worst-case 1:1 FEC overhead.',
          'In an isolated EC-V virtual lab (or packet-loss emulator like Linux `netem` between two lab tunnels), introduce 2% packet loss and 20ms jitter on `INET`.',
          'Compare `High Quality` Adaptive FEC + POC vs unconditioned raw tunnel TCP throughput and inspect `show flow` / `show interfaces tunnel summary`.',
          'Verify rollback procedure by reverting a single site BIO assignment in Orchestrator / lab config.'
        ]
      },
      references: [
        {
          label: 'HPE Aruba EdgeConnect Business Intent Overlays (BIOs) Guide',
          url: 'https://arubanetworking.hpe.com/techdocs/sdwan/docs/orch/configuration/overlays/bios/'
        },
        {
          label: 'HPE Aruba Orchestrator Overlays & Path Conditioning Reference',
          url: 'https://arubanetworking.hpe.com/techdocs/sdwan/docs/orch/configuration/overlays/'
        },
        {
          label: 'EdgeConnect Interface & Route Labels Configuration',
          url: 'https://arubanetworking.hpe.com/techdocs/sdwan/docs/orch/configuration/overlays/interface-labels/'
        }
      ]
    }
  );

  // 5. Manufacturing & Warehouse Wi-Fi Engineering (Ekahau, Patch Antennas, AGVs & 6 GHz AFC)
  addTopic(
    aruba,
    {
      id: 'aruba-wireless',
      name: 'Aruba Wireless Architecture (AOS-8, AOS-10 & RF Design)',
      icon: '📡',
      summary: 'AOS-8 vs AOS-10, large-office and warehouse RF design, roaming/AirMatch, PEF firewall, and troubleshooting.'
    },
    {
      id: 'warehouse-industrial-rf',
      name: 'Warehouse & Manufacturing RF Engineering (Ekahau & 6 GHz AFC)',
      summary: 'High-ceiling warehouse RF design, racking attenuation, directional patch antennas, Ekahau surveys, AGV roaming, and 6 GHz AFC Standard Power.'
    },
    {
      id: 'aruba-ekahau-warehouse-rf',
      title: 'Warehouse & Manufacturing Wi-Fi: High Ceilings, Directional Antennas, Ekahau Surveys, AGV Roaming & 6 GHz AFC',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Engineer high-bay rack-aisle wireless using directional patch antennas, 1.5m-height Ekahau APoS validation, 802.11k/r/v tuning for AGVs/scanners, and 6 GHz AFC Standard Power planning.',
      tags: ['Warehouse Wi-Fi', 'Ekahau', 'Directional Patch', 'Racking Attenuation', 'AGV Roaming', '6 GHz AFC', 'Aruba AOS-10'],
      overview: 'Warehouse and manufacturing wireless failures occur when architects copy open-office omnidirectional ceiling designs into 10–15m high facilities packed with steel racking, liquid/metal inventory, and fast-moving forklifts/AGVs. Reliable industrial Wi-Fi requires external directional patch/aisle antennas (connectorized Aruba AP-634/654/734), Ekahau AP-on-a-Stick (APoS) validation measured at real scanner/AGV heights, deterministic roaming tuning, and 6 GHz Standard Power (SP) backed by Automated Frequency Coordination (AFC).',
      keyConcepts: [
        {
          term: 'High-Ceiling Path Loss & Racking Attenuation',
          detail: 'Mounting an integrated omni AP at 12–14m (40–45 ft) wastes vertical RF energy, causes multi-aisle co-channel interference (CCI), and creates severe up-link asymmetry for handheld scanners. Loaded metal racks add 15–35 dB attenuation (worse for liquids/metal stock) and intense multipath reflections.'
        },
        {
          term: 'Directional Patch & Narrow-Aisle Antennas',
          detail: 'Connectorized APs paired with directional antennas (e.g., 60°x60° or 30°x60° dual-pol patch/sector antennas) mounted at aisle ends or down-tilted overhead focus RF energy strictly down each rack canyon—boosting forward SNR while isolating adjacent aisles from CCI.'
        },
        {
          term: 'Ekahau Predictive vs APoS vs Post-Validation Surveys',
          detail: 'Predictive Ekahau models set baseline AP counts using real rack heights and calibrated dB rack attenuation, but NEVER skip an AP-on-a-Stick (APoS) physical survey with the exact target antenna at actual mounting height/tilt. Measure from handheld scanner height (1.2–1.8m) and confirm -65 dBm primary / -70 dBm secondary overlap.'
        },
        {
          term: 'AGV & Forklift Roaming Tuning',
          detail: 'Mobile scanners and Autonomous Guided Vehicles (AGVs) cross cells rapidly and often run embedded single-stream or legacy supplicants. Disable 802.11b slow rates (set minimum basic rate 12 or 24 Mbps), limit TX power to match client capabilities (~14–17 dBm EIRP vs screaming 24 dBm), and bench-test 802.11r (FT) vs OKC + 802.11k/v before enabling—many industrial Zebra/AGV NICs drop frames on FT!'
        },
        {
          term: '6 GHz Standard Power (SP) & AFC (Automated Frequency Coordination)',
          detail: 'Unlike indoor Low Power Indoor (LPI) APs, connectorized APs (e.g., Aruba AP-634/734) running 6 GHz Standard Power achieve higher EIRP for large warehouse footprints—but MUST query a certified AFC service at least every 24 hours via Aruba Frequency Coordination Orchestrator (FCO) with verified GPS geolocation/ellipse (`Lat/Lon/Altitude/Uncertainty`) to protect licensed 6 GHz microwave incumbents.'
        }
      ],
      architectureDetails: [
        '6 GHz AFC Multi-Band Fallback Mandate: NEVER deploy a 6 GHz-only SSID in a warehouse relying on Standard Power + AFC! If GPS lock degrades indoors under a steel roof (preventing an accurate GPS uncertainty ellipse) or FCO cloud reachability pauses during a WAN outage, the 6 GHz SP radio stops transmitting when its 24-hour AFC lease expires. Always broadcast multi-band (5 GHz + 6 GHz) SSIDs so AGVs/scanners stay online seamlessly on 5 GHz.',
        'Antenna Mounting & Orientation Hygiene: When mounting directional patch antennas on warehouse trusses or end-of-aisle brackets, align azimuth and elevation down-tilt strictly to the Ekahau design plan, maintain polarization diversity, and physically separate APs from high-voltage motor VFDs, LED high-bay drivers, and cold-storage freezer condensers (use NEMA enclosures / freezer-rated antennas in sub-zero zones).',
        'Preconditions Before Deploying Warehouse RF / AFC Profiles: Complete an Ekahau APoS validation (testing both empty and stocked rack zones), verify GPS antenna sky-view or derived location anchor APs (`show ap gps summary` / `ellipse`), confirm HPE GreenLake / Aruba Central FCO integration, and validate AGV/scanner supplicant compatibility with 802.11k/v/r and WPA3/WPA2 transition in an isolated staging aisle.',
        'Operational Risk Warning: Cranking 5 GHz/6 GHz AP TX power to max (24–30 dBm) without matching scanner TX power (~12–15 dBm) produces "sticky" forklifts showing full signal bars that fail upstream ACK/TCP keepalives—stopping AGVs mid-aisle; likewise, enabling 802.11r without validating industrial scanner firmware causes immediate roaming auth loops.',
        'Deterministic Rollback Procedure: (1) Keep the baseline RF/SSID profile cloned before tuning basic rates, 802.11r, or 6 GHz AFC parameters; (2) If AGVs/scanners fail to roam or drop off 6 GHz after a profile edit, revert the AP Group / Central UI Group back to the pre-change 5 GHz-anchored RF profile (`show ap bss-table` + `show radio config` to verify); (3) Disable `6 GHz Standard Power` fallback to LPI/5 GHz-only on the affected aisle group while diagnosing GPS/AFC logs.'
      ],
      cliConfigs: [
        {
          title: 'Aruba Warehouse 5 GHz / 6 GHz Multi-Band RF & Roaming Hardening Profile',
          platform: 'Aruba AOS-8 / AOS-10 RF & SSID Profile',
          code: `! 1. Warehouse 5 GHz Radio Profile (20 MHz high-reuse aisles, balanced TX power)
rf dot11a-radio-profile WH-5GHZ-AISLE
  channel-width 20mhz
  min-tx-power 12
  max-tx-power 18
  beacon-interval 100
  exit

! 2. Warehouse 6 GHz Radio Profile (40/80 MHz, multi-band fallback mandatory with AFC)
rf dot11-6ghz-radio-profile WH-6GHZ-AISLE
  channel-width 40mhz
  min-tx-power 15
  max-tx-power 21
  exit

! 3. Industrial Scanner / AGV SSID Profile (Drop slow 1-11 Mbps rates; 802.11k/v without blind 11r)
wlan ssid-profile WH-AGV-SCANNER
  a-basic-rates 12 24
  a-tx-rates 12 18 24 36 48 54
  g-basic-rates 12 24
  dot11k-enable
  dot11v-enable
  ! Enable dot11r ONLY after validating Zebra/AGV client firmware on bench
  no dot11r-enable
  exit`
        },
        {
          title: 'Aruba 6 GHz AFC, GPS Geolocation & Active Radio Verification CLI',
          platform: 'Aruba AOS-10 / AOS-8 Operational CLI (Read-Only)',
          code: `# Verify active 6 GHz channels, EIRP limits & connected client counts
show ap active 6GHz details
show aps

# Verify 6 GHz Standard Power AFC channel grant history & FCO agent status
show ap remote debug afc-channel history ap-name WH-AP-AISLE04
show-fco-status

# Verify GPS fix & confidence ellipse required for Standard Power AFC compliance
show ap gps summary ap-name WH-AP-AISLE04
show ap gps ellipse ap-name WH-AP-AISLE04`
        }
      ],
      expected: 'Simulated evidence (no live AP/Central cluster queried): `show ap gps summary` returns valid Latitude/Longitude/Altitude with tight horizontal uncertainty in `show ap gps ellipse`. `show ap remote debug afc-channel history` lists active granted 6 GHz UNII-5/UNII-7 channels with valid expiry timestamps (<24h refresh), and `show ap active 6GHz details` confirms 40 MHz channels running at AFC-approved EIRP alongside healthy 5 GHz multi-band fallback radios.',
      comparisonTable: {
        title: 'Warehouse RF Antenna & 6 GHz Power Mode Comparison',
        headers: ['Design Choice', 'RF Pattern & Use Case', 'Pros', 'Caveats / Failure Mode'],
        rows: [
          ['Ceiling Omni at 14m', 'Open Staging / Low-Rack (<6m)', 'Simple cabling; low cost', 'High CCI & poor client SNR in tall >8m metal racking'],
          ['Directional Patch (Down-Aisle)', 'Narrow Racking Aisles (8–15m)', 'High forward gain; minimizes cross-aisle CCI', 'Requires precise mount tilt & Ekahau APoS verification'],
          ['6 GHz LPI (Integrated AP)', 'Indoor Offices / Lower Ceilings', 'No AFC/GPS needed; simple deploy', 'Lower PSD/EIRP limit limits reach in tall industrial bays'],
          ['6 GHz Standard Power + AFC', 'Connectorized Warehouse APs (AP-634/734)', 'Higher EIRP unlocks 6 GHz external directional antennas', 'Requires valid GPS/FCO sync every 24h + 5 GHz fallback SSID']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Forklift tablets and AGVs lose connectivity briefly every 30–60 seconds while driving straight down long racked aisles.',
          causes: [
            'Insufficient cell overlap (missing -67/-70 dBm secondary signal at aisle intersections) or screaming AP TX power causing sticky association to a distant aisle-end AP.',
            '802.11r (Fast BSS Transition) enabled on SSID when embedded AGV/scanner Wi-Fi driver rejects FT action frames, or missing 5 GHz neighbor coverage.'
          ],
          resolution: [
            'Walk the exact AGV path with Ekahau Sidekick checking primary/secondary RSSI (`-65/-70 dBm`), SNR (`>=25 dB`), and roaming handoff events.',
            'Lower AP max TX power (`15–18 dBm`) to eliminate sticky clients, confirm `12/24 Mbps` basic rates, and test disabling `802.11r` if client drivers exhibit FT auth drops.'
          ]
        },
        {
          symptom: 'Connectorized 6 GHz Standard Power warehouse APs show 6 GHz radios disabled or revert to low power unexpectedly.',
          causes: [
            'AP lost GPS fix / uncertainty ellipse inside the steel-roofed warehouse and failed its 24-hour AFC geolocation query.',
            'FCO cloud communication to HPE Aruba Central / GreenLake failed, expiring the AFC channel grant.'
          ],
          resolution: [
            'Run `show ap gps summary`, `show ap gps ellipse`, and `show ap remote debug afc-channel history` to check geolocation validity and AFC lease expiry.',
            'Deploy an outdoor/skylight GPS-capable anchor AP (FTM/Wi-Fi location propagation) or external GPS puck where needed, and verify multi-band (5+6 GHz) SSID keeps warehouse scanners online continuously.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does an Ekahau AP-on-a-Stick (APoS) physical survey remain mandatory in warehouses even after running an Ekahau 3D predictive design?',
          a: 'Warehouse inventory changes constantly—pallet density, liquid/metallic stock, and high-bay steel shelving cause unpredictable 15–35 dB attenuation and floor/beam multipath reflections that generic predictive wall materials miss. APoS with the exact directional antenna mounted at true truss height reveals actual aisle bleed and scanner-height uplink SNR before drilling mounts.',
          difficulty: 'Principal'
        },
        {
          q: 'Why should you NEVER configure a 6 GHz-only SSID in a warehouse using Standard Power APs with AFC?',
          a: 'Standard Power 6 GHz radios legally require valid geolocation and an active AFC grant refreshed at least every 24 hours. If indoor steel roofing degrades GPS uncertainty or an internet/FCO outage prevents AFC renewal, the 6 GHz radio must cease Standard Power operation. A multi-band (5 GHz + 6 GHz) SSID guarantees AGVs and barcode scanners fail over smoothly to 5 GHz with zero production halt.',
          difficulty: 'Principal'
        },
        {
          q: 'How do you fix a "sticky client" forklift scanner that holds onto an old AP at -82 dBm until its WMS session drops?',
          a: 'Reduce excessive AP transmit power so the AP cell edge matches the scanner’s 12–15 dBm transmit capability, disable legacy 802.11b/slow rates (set 12/24 Mbps minimum basic rates so management beacons shrink the cell boundary cleanly), and enable 802.11k/v neighbor reporting with validated overlap (-67 dBm) between adjacent aisle APs.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Warehouse Aisle RF Budgeting, Roaming Profile & AFC Audit',
        objectives: [
          'Model aisle directional patch coverage vs omnidirectional failure and balance AP-to-scanner TX power.',
          'Validate Aruba 6 GHz AFC health, GPS ellipse verification, and multi-band SSID fallback.'
        ],
        steps: [
          'Create an Ekahau or RF link-budget worksheet for a 100m x 12m high-ceiling aisle (25 dB loaded rack attenuation) comparing an omni AP vs a 60° directional patch antenna.',
          'Apply the `WH-5GHZ-AISLE`, `WH-6GHZ-AISLE`, and `WH-AGV-SCANNER` Aruba profile stanzas in a lab cluster or config validation template.',
          'Run `show ap active 6GHz details`, `show ap gps ellipse`, and `show ap remote debug afc-channel history` to verify AFC lease compliance.',
          'Simulate an AFC lease expiry / 6 GHz radio disable and confirm test clients stay connected via the 5 GHz multi-band SSID.'
        ]
      },
      references: [
        {
          label: 'HPE Aruba AOS-10 AP-Only & Radio Architecture Guide',
          url: 'https://arubanetworking.hpe.com/techdocs/aos/aos10/design/ap-only/'
        },
        {
          label: 'HPE Aruba Networking Central Documentation Portal',
          url: 'https://arubanetworking.hpe.com/techdocs/central/latest/content/home.htm'
        },
        {
          label: 'Ekahau 6 GHz & Wi-Fi 7 Design Solutions',
          url: 'https://www.ekahau.com/solutions/6-ghz-and-wi-fi-7-solutions/'
        }
      ]
    }
  );

  // ===========================================================================
  // PART 3: CORE & CROSS-VENDOR OT / ICS DEFENSE-IN-DEPTH (1 Topic)
  // ===========================================================================
  const core = vendors.find(v => v.id === 'core-engineering');

  addTopic(
    core,
    {
      id: 'ot-ics-industrial-networking',
      name: 'OT / ICS Industrial Networking & Security',
      icon: '🏭',
      summary: 'Defensive industrial network architecture: Purdue / ISA-95 and IEC 62443 Zones & Conduits, PROFINET vs OPC UA vs EtherNet/IP, vendor remote access governance, and brownfield NAC.'
    },
    {
      id: 'purdue-iec62443-architecture',
      name: 'Purdue / IEC 62443 Zones, Conduits & Defensive OT Governance',
      summary: 'Defense-in-depth for industrial environments: Purdue levels, IEC 62443 Zones & Conduits, industrial protocols, remote access DMZ, and passive brownfield onboarding.'
    },
    {
      id: 'ot-purdue-iec62443-conduits',
      title: 'Industrial OT Defense-in-Depth: Purdue / IEC 62443 Zones & Conduits, Protocols, Vendor Remote Access & Brownfield NAC',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Segment Purdue Level 0-3 OT cells into IEC 62443 Zones & Conduits with Level 3.5 IT/OT DMZ jump-host mediation, PROFINET/OPC-UA determinism protection, and passive brownfield NAC onboarding.',
      tags: ['OT Security', 'Purdue Model', 'ISA-95', 'IEC 62443', 'Zones & Conduits', 'PROFINET', 'OPC UA', 'EtherNet/IP', 'NIST 800-82'],
      overview: 'Securing Operational Technology (OT) and Industrial Control Systems (ICS) flips standard IT priorities: Safety and Availability precede Confidentiality, legacy PLCs often cannot be patched or rebooted for years, and active vulnerability scanning can crash real-time controllers. Defensive OT architecture maps the Purdue (ISA-95) hierarchy into IEC 62443 Zones and Conduits, terminates all external dependencies in a Level 3.5 IT/OT DMZ, accounts for deterministic protocols (PROFINET, OPC UA, EtherNet/IP), and deploys passive discovery instead of disruptive active NAC.',
      keyConcepts: [
        {
          term: 'Purdue (ISA-95) & IEC 62443 Zones and Conduits',
          detail: 'Purdue separates Physical Process (L0), Basic Control PLCs/RTUs (L1), Area Supervisory HMIs (L2), Site Manufacturing/Historian/EWS (L3), IT/OT DMZ (L3.5), and Enterprise IT (L4/5). IEC 62443-3-2 groups assets sharing common risk/Security Level Targets (SL-T) into Zones and allows traffic ONLY over explicitly inspected, directional Conduits. Safety Instrumented Systems (SIS) require a separate isolated Zone.'
        },
        {
          term: 'Level 3.5 IT/OT DMZ (Zero Direct IT-to-PLC Paths)',
          detail: 'All IT/OT integrations terminate in the Level 3.5 DMZ: Historian data mirrors pull from L3 to DMZ before L4 BI tools read from DMZ; Windows WSUS/AV relays mirror patches in DMZ; and vendor remote access terminates on a DMZ MFA/ZTNA jump host—eliminating any routable L3 path from corporate IT straight to L1 PLCs.'
        },
        {
          term: 'PROFINET vs EtherNet/IP vs OPC UA Protocol Behavior',
          detail: 'PROFINET RT/IRT cyclic I/O uses Layer 2 EtherType `0x8892` (non-routable at L3, deterministic ms/sub-ms latency, DCP discovery); EtherNet/IP uses CIP over TCP/44818 + UDP/2222 (routable over L3 Conduits, requires CIP Read vs Write inspection); OPC UA (TCP/4840 or HTTPS) adds X.509 mutual TLS and structured data modeling ideal for L3-to-DMZ Historian conduits.'
        },
        {
          term: 'Vendor Remote Access Governance',
          detail: 'Unmonitored vendor VPNs or dual-homed 4G/LTE modems inside PLC cabinets bypass plant security completely. Enforce time-bound, ticketed access via an IT/OT DMZ Bastion/ZTNA broker requiring Phishing-Resistant MFA, Plant Manager approval per session, full video/keystroke recording, and automatic session termination.'
        },
        {
          term: 'Brownfield NAC Limitations & Safe Passive Onboarding',
          detail: 'DEFENSIVE-ONLY PRINCIPLE: Never run active Nmap/Nessus scans or aggressive 802.1X/CoA port bounces against live Level 0–2 PLCs—fragile embedded IP stacks drop real-time cyclic I/O or lock up! Use passive SPAN/TAP telemetry for asset inventory, static switch port-security in monitor mode first, and transparent L2 Virtual Wire or scheduled turnaround cutovers.'
        }
      ],
      architectureDetails: [
        'Defensive-Only Scanning Rule (NIST SP 800-82 Rev. 3): Active network discovery (Nmap SYN floods, SNMP brute-force, vulnerability scanners) against live OT controllers can exhaust PLC CPU/socket tables and halt physical production lines or safety interlocks. Always gather OT inventory via passive switch SPAN/TAP sensors (or offline backup project files from STEP 7 / Studio 5000) and perform any active validation strictly on isolated offline test benches.',
        'Dual-Homed Asset Elimination: A single Engineering Workstation (EWS) or Historian server connected simultaneously to a Corporate IT NIC and a Plant OT NIC bridges Level 4 directly into Level 1—invalidating the entire firewall DMZ! Enforce single-homed NIC placement and route all file transfers through an audited DMZ data broker/kiosk.',
        'Preconditions Before Enforcing Any OT Conduit Firewall or Switch Port Policy: Complete a 14-to-30-day passive traffic baseline capturing every legitimate polling source, Engineering Workstation IP, and cyclic protocol port (`OPC UA 4840`, `CIP 44818`, `NTP`, `Syslog`), obtain written sign-off from the Controls/Automation Engineering lead, and ensure initial enforcement policies run in `monitor/log-only` mode before switching to `deny/block`.',
        'Operational Risk Warning: Enabling `802.1X` enforcement, `MAB` re-auth timers, aggressive `Storm-Control` thresholds, or blocking Layer 2 `PROFINET/DCP` multicast (`01:0e:cf:00:00:00`) on a live manufacturing switch without prior bench testing can immediately sever PLC-to-drive cyclic I/O and trigger an emergency E-Stop plant shutdown.',
        'Deterministic Rollback Procedure: (1) Every new OT Conduit firewall policy or switch ACL change must be staged during a planned turnaround window with a saved configuration checkpoint (`checkpoint` / `save config`); (2) If cyclic I/O alarms or HMI loss occur, immediately revert the newly enabled Conduit policy back to `monitor`/`allow-logged` (or execute switch `checkpoint rollback`) within 2 minutes and verify PLC-to-HMI watchdog heartbeats recover before resuming diagnostics.'
      ],
      cliConfigs: [
        {
          title: 'Defensive IEC 62443 L3-to-DMZ Conduit Policy Pattern (Monitor-First, Zero IT->PLC)',
          platform: 'Vendor-Neutral NGFW / Industrial Firewall Conduit Design',
          code: `# Defensive IEC 62443 Conduit Specification (Illustrative Policy Architecture)
# Principle: Strict directional DMZ (Level 3.5) termination; ZERO direct Level 4 -> Level 1/2 rules

# Conduit C1: L3 Site Historian -> L3.5 DMZ Historian Replica (OPC UA over TLS TCP/4840)
Rule: C1-HIST-OPCUA-PUSH
  Source Zone:      OT-L3-OPS       (10.120.30.10/32 - Site Historian)
  Destination Zone: OT-L35-DMZ      (10.120.35.20/32 - DMZ Mirror)
  Application/Port: OPC-UA (TCP/4840)
  Action:           Allow + OT Protocol Inspection + Log-End

# Conduit C2: L4 Corporate BI -> L3.5 DMZ Historian Replica (Read-Only HTTPS)
Rule: C2-IT-BI-READ
  Source Zone:      IT-L4-CORP      (10.50.40.0/24 - Analytics Servers)
  Destination Zone: OT-L35-DMZ      (10.120.35.20/32 - DMZ Mirror)
  Application/Port: HTTPS (TCP/443)
  Action:           Allow + Threat Inspection + Log-End

# Conduit C3: Explicit Guardrail Blocking Direct IT -> Cell PLC / HMI Access
Rule: C3-DENY-DIRECT-IT-OT
  Source Zone:      IT-L4-CORP
  Destination Zone: [ OT-L2-SCADA OT-L1-CELL-PLC OT-SIS-SAFETY ]
  Application/Port: any
  Action:           Deny + High-Priority SIEM Alert`
        },
        {
          title: 'Passive Read-Only Switch Telemetry & SPAN Audit (Non-Intrusive Verification)',
          platform: 'Industrial Switch Read-Only Diagnostics (No Active PLC Scanning)',
          code: `# 1. Read-only switch port, MAC & L2 neighbor inspection (passive, zero packet injection to PLCs)
show interfaces status
show mac address-table vlan 110
show lldp neighbors

# 2. Verify passive SPAN / mirror session feeding OT IDS sensor (Claroty / Nozomi / Sensor)
show monitor session 1

# 3. Verify IGMP snooping & MRP ring health without bouncing live cell ports
show ip igmp snooping vlan 110
show mrp ports`
        }
      ],
      expected: 'Simulated evidence (no live plant devices queried): Conduit audit verifies zero direct `IT-L4-CORP -> OT-L1-CELL-PLC` routes or rules exist; `C1-HIST-OPCUA-PUSH` and `C2-IT-BI-READ` terminate cleanly inside `OT-L35-DMZ`. Passive `show monitor session 1` confirms unidirectional SPAN/TAP delivery to the passive OT sensor, while `show mac address-table` and `show lldp neighbors` verify known PLC/HMI inventory without injecting active probes onto Level 1 control subnets.',
      comparisonTable: {
        title: 'Industrial Protocol Engineering & Firewall Conduit Characteristics',
        headers: ['Protocol', 'OSI Layer & Ports', 'Timing / Routing Constraint', 'Defensive Conduit Control'],
        rows: [
          ['PROFINET (RT / IRT)', 'Layer 2 EtherType 0x8892 + DCP', 'Sub-ms to ms cyclic I/O; non-routable across L3', 'Isolate inside Cell Zone; protect via L2 VLAN, MRP & passive MAC audit'],
          ['EtherNet/IP (CIP)', 'TCP/44818 (explicit) + UDP/2222 (I/O)', 'Routable over L3; cyclic UDP sensitive to jitter', 'Enforce CIP DPI (permit Read HMI->PLC; restrict Write/Program to EWS only)'],
          ['OPC UA (IEC 62541)', 'TCP/4840 (Binary) or HTTPS/443', 'Built-in X.509 mutual auth, signing & encryption', 'Preferred protocol for L3 -> L3.5 DMZ Historian & IT/OT data exchange'],
          ['Modbus TCP / S7comm', 'TCP/502 (Modbus), TCP/102 (S7)', 'Cleartext unauthenticated legacy protocols', 'Wrap inside local Cell Zone; block direct IT crossing; apply virtual patching IPS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Vendor engineers report they can authenticate to the IT/OT DMZ Bastion Jump Host, yet cannot upload logic or diagnose a specific Level 1 PLC during a scheduled maintenance window.',
          causes: [
            'The Bastion Jump Host inside Level 3.5 DMZ lacks a scoped, time-bound Conduit rule permitting Engineering Workstation protocols (`TCP/44818` or `TCP/102`) toward that specific Cell Zone.',
            'An undocumented dual-homed jump host was retired without migrating the vendor’s licensed PLC engineering software onto the approved L3.5 Bastion.'
          ],
          resolution: [
            'Verify the approved change ticket and enable ONLY the specific time-bounded DMZ-to-Cell Conduit rule for the scheduled maintenance window, logging full session activity.',
            'Verify PLC programming traffic routes cleanly from the DMZ Bastion without bypassing firewall inspection, and revoke the temporary rule when the ticket closes.'
          ]
        },
        {
          symptom: 'Enabling MAB/802.1X NAC enforcement or aggressive storm-control on a brownfield plant switch causes drives/PLCs to lose cyclic I/O watchdogs.',
          causes: [
            'Legacy PLCs lack 802.1X supplicants and dropped frames during MAB re-authentication timeouts or switch port authentication transitions.',
            'PROFINET/EtherNet/IP cyclic multicast bursts triggered overly tight broadcast/multicast storm-control thresholds.'
          ],
          resolution: [
            'Immediately roll back enforcement to passive/open monitoring mode on the affected cell ports and confirm PLC watchdogs clear.',
            'Replace active 802.1X on brownfield L0–L2 ports with passive SPAN-based NAC profiling, physical port locks on spare jacks, and monitor-only MAC learning alerts.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does Purdue / IEC 62443 strictly prohibit direct L3/firewall rules from Corporate IT (Level 4) directly to PLCs (Level 1), even with MFA?',
          a: 'Direct routing violates Zone & Conduit defense-in-depth: if an IT endpoint or corporate identity system is compromised by ransomware, attackers gain direct TCP reachability to unpatched cleartext PLCs (`Modbus`, `S7comm`, `EtherNet/IP`). Terminating Historian mirrors, patch relays, and MFA jump hosts inside an intermediate Level 3.5 IT/OT DMZ breaks lateral movement and forces every transaction to stop and re-authenticate in the DMZ.',
          difficulty: 'Principal'
        },
        {
          q: 'Explain why PROFINET RT/IRT behaves fundamentally differently across an L3 firewall compared to OPC UA.',
          a: 'PROFINET RT/IRT operates directly over Layer 2 Ethernet frames (EtherType `0x8892`) with sub-millisecond to millisecond deterministic cyclic timing—it is non-routable across Layer 3 IP boundaries and cannot traverse standard L3 firewalls without degrading timing. OPC UA runs over TCP/4840 (or HTTPS) with built-in X.509 certificate authentication and encryption, making it ideal for routable Level 3 to Level 3.5 DMZ conduits.',
          difficulty: 'Senior'
        },
        {
          q: 'Why do enterprise IT active vulnerability scanners (Nessus/Nmap) and strict 802.1X NAC enforcement frequently fail or cause outages in brownfield OT plants?',
          a: 'Legacy PLC/RTU TCP/IP stacks have tiny memory/socket buffers and real-time watchdog timers; rapid SYN/port probes or malformed packets from active scanners can freeze the communication processor and trip physical machinery. Similarly, PLCs lack 802.1X supplicants and cannot tolerate MAB re-auth port resets. Brownfield OT relies on passive SPAN/TAP asset discovery and monitor-first segmentation instead.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Architecture Worksheet: Design an IEC 62443 Zone & Conduit Matrix with Level 3.5 DMZ',
        objectives: [
          'Classify Level 0–4 industrial assets into IEC 62443 Zones (including isolated Safety Zone) and define directional Conduits.',
          'Document safe passive brownfield discovery and vendor remote access governance without active PLC scanning.'
        ],
        steps: [
          'Map a sample manufacturing plant (Line-A PROFINET PLCs, Area HMI, Site Historian, Safety PLC, Vendor Laptop, Corporate BI) onto Purdue Levels 0 through 4.',
          'Group assets into IEC 62443 Zones and draw explicit unidirectional/bidirectional Conduits terminating inside a Level 3.5 DMZ (zero L4->L1/L2 paths).',
          'Specify exact protocols (`OPC UA TCP/4840`, `HTTPS TCP/443`, L2 `PROFINET 0x8892` inside Cell) and passive SPAN monitoring ports.',
          'Write a 5-step vendor maintenance access workflow (MFA, time-boxed rule, recording, post-work revocation) and a 2-minute firewall Conduit rollback procedure.'
        ]
      },
      references: [
        {
          label: 'NIST SP 800-82 Rev. 3: Guide to Operational Technology (OT) Security',
          url: 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf'
        },
        {
          label: 'ISA/IEC 62443 Series of Industrial Automation & Control Systems Standards',
          url: 'https://www.isa.org/standards/isa-62443-series-of-standards'
        },
        {
          label: 'CISA ICS Recommended Practices & Defense-in-Depth',
          url: 'https://www.cisa.gov/resources-tools/resources/ics-recommended-practices'
        }
      ]
    },
    3
  );
})();
