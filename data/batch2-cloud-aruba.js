// Batch 2 Deep Cloud (AWS & Azure) and HPE Aruba Enterprise Modules
// Safely appends 20 progressive lessons across cloud (12) and aruba (8).
(() => {
  'use strict';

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
  // PART A: AWS & AZURE ENTERPRISE NETWORKING (12 Topics under `cloud`)
  // ===========================================================================
  const cloud = vendors.find(v => v.id === 'cloud');

  const cloudArchCat = {
    id: 'cloud-architecture-connectivity',
    name: 'Cloud & Multicloud Network Architecture',
    icon: '☁',
    summary: 'Enterprise AWS, Azure, and Multicloud routing: Inspection VPCs with TGW/GWLB, Azure Virtual WAN & ExpressRoute, Route Server, and Split-DNS / FinOps.'
  };

  const cloudSecObsCat = {
    id: 'cloud-security-observability',
    name: 'Cloud Network Security, Inspection & Flow Observability',
    icon: '🛡️',
    summary: 'Cloud-native stateful firewalling (AWS Network Firewall Suricata/TLS), VPC/VNet Flow Logs v2/v5, Traffic Analytics, and cross-AZ egress FinOps.'
  };

  const subAwsVpcTransit = {
    id: 'aws-vpc-transit-core',
    name: 'AWS VPC Addressing, Egress & Transit Routing',
    summary: 'VPC CIDR design, AWS VPC IPAM pools, IGW 1:1 public mapping, NAT Gateway port limits vs VPC Endpoints, and TGW route table isolation.'
  };

  const subAwsHybridWan = {
    id: 'aws-hybrid-global-wan',
    name: 'AWS Direct Connect & Cloud WAN Architecture',
    summary: 'Direct Connect Private/Transit VIFs, MACsec, BGP communities & BFD failover, plus AWS Cloud WAN Core Networks, Segments, and Network Function Groups.'
  };

  const subAzureCore = {
    id: 'azure-vnet-hybrid-core',
    name: 'Azure VNet Routing, NVA HA, ExpressRoute & vWAN',
    summary: 'System Routes vs UDRs, HA NVAs behind Standard ILB (DSR/Floating IP), ExpressRoute FastPath & MACsec, vWAN Routing Intent, and Private Link DNS / SNAT.'
  };

  const subAwsNfw = {
    id: 'aws-network-firewall-inspection',
    name: 'AWS Network Firewall & Stateful Inspection',
    summary: 'Distributed vs centralized AWS Network Firewall topologies, Suricata Strict vs Action rule ordering, and outbound/inbound TLS inspection caveats.'
  };

  const subCloudObs = {
    id: 'cloud-flow-observability-finops',
    name: 'Cloud Flow Logs, Traffic Analytics & Network FinOps',
    summary: 'AWS VPC Flow Logs v5, Azure VNet Flow Logs & Traffic Analytics, cross-AZ hairpins, and data-transfer cost attribution.'
  };

  // ---------------------------------------------------------------------------
  // 1. cloud-aws-vpc-cidr-ipam
  // ---------------------------------------------------------------------------
  addTopic(
    cloud,
    cloudArchCat,
    subAwsVpcTransit,
    {
      id: 'cloud-aws-vpc-cidr-ipam',
      title: 'AWS VPC CIDR Planning, Secondary CIDRs, VPC IPAM Governance & Overlap Guardrails',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Structure non-overlapping AWS multi-region VPC IPv4/IPv6 hierarchies with VPC IPAM pools, RFC 6598 secondary CIDRs for EKS pods, and cross-RFC1918 association guardrails.',
      tags: ['AWS', 'VPC', 'IPAM', 'CIDR', 'RFC 6598', 'EKS Custom Networking', 'Secondary CIDR'],
      overview: 'Enterprise AWS network failures frequently begin on Day 0 when teams deploy default `172.31.0.0/16` or uncoordinated `/16` VPCs that later collide during Transit Gateway, Cloud WAN, or M&A integration. AWS VPC IPAM automates hierarchical pool allocation across AWS Organizations, enforces CIDR uniqueness guardrails, and pairs with secondary VPC CIDRs (`100.64.0.0/10` RFC 6598) to scale Kubernetes (EKS) pod density without exhausting precious RFC 1918 enterprise space.',
      keyConcepts: [
        {
          term: 'VPC Primary vs Secondary CIDR Restrictions',
          detail: 'Every AWS VPC IPv4 CIDR must be between `/16` and `/28` and reserves 5 IPs per subnet (`.0` network, `.1` VPC router, `.2` DNS, `.3` future, broadcast). Crucially, if a VPC primary CIDR is in `10.0.0.0/8`, AWS blocks adding secondary CIDRs from `172.16.0.0/12`, `192.168.0.0/16`, or `198.19.0.0/16`—yet permits other `10.0.0.0/8` blocks or RFC 6598 (`100.64.0.0/10`).'
        },
        {
          term: 'RFC 6598 Secondary CIDRs for EKS Pod Networking',
          detail: 'Assigning RFC 6598 (`100.64.0.0/10`) as a secondary VPC CIDR dedicated to EKS `AWS VPC CNI` custom networking keeps pods off scarce corporate RFC 1918 space while nodes stay in RFC 1918 subnets (`10.x`). Note: you MUST create the VPC with RFC 1918 first, because a VPC created with `100.64.0.0/10` primary cannot later add RFC 1918 secondaries.'
        },
        {
          term: 'AWS VPC IPAM Hierarchical Pools & Scopes',
          detail: 'IPAM defines a Private Scope containing a Top-Level Pool (e.g., `10.0.0.0/8` enterprise allocation), Regional Sub-Pools (`us-east-1: 10.64.0.0/12`, `eu-central-1: 10.80.0.0/12`), and Environment Pools (`prod`, `nonprod`) shared via AWS Resource Access Manager (RAM) with `auto-import` enabled.'
        },
        {
          term: 'CIDR Overlap Prevention & Allocation Rules',
          detail: 'IPAM enforces `allocation-min-netmask` / `allocation-max-netmask` (e.g., `/20` to `/24` for spoke VPCs) and blocks duplicate allocations inside the same IPAM Scope. For non-routable local Pod/NAT ranges (`100.64.0.0/10`), carve a separate non-routable IPAM pool or bypass TGW route propagation.'
        }
      ],
      architectureDetails: [
        'Summarizable Regional CIDR Hierarchy: Allocate contiguous `/12` or `/13` blocks per AWS Region (never scatter `/24` slices across regions) so Transit Gateway, Cloud WAN, and Direct Connect edge routers summarize regional advertisements into single aggregate prefixes instead of exhausting BGP RIB limits (100 routes per Direct Connect VIF).',
        'VPC Route Table `local` Target & Existing Route Check: Associating a secondary CIDR automatically injects an unremovable `local` route into every route table in that VPC. AWS rejects a secondary CIDR association if any VPC route table already has a static/propagated route matching or more specific than an overlapping sub-prefix, or if an active VPC Peering connection collides.',
        'Preconditions Before Modifying IPAM Pools or Secondary CIDRs: Audit existing Transit Gateway, Cloud WAN, and Direct Connect route tables for any `100.64.0.0/10` or target RFC 1918 routes; confirm VPC primary CIDR class (`10/8` vs `172.16/12`); and verify whether EKS nodes require SNAT (`AWS_VPC_K8S_CNI_EXTERNALSNAT=false`) when pods run in non-routable `100.64.0.0/10`.',
        'Operational Risk Warning: Disassociating a secondary CIDR or changing an IPAM pool allocation fails if even one ENI, Lambda hyperplane ENI, or subnet remains inside that CIDR; conversely, propagating `100.64.0.0/16` from multiple EKS VPCs into a shared TGW creates silent cross-VPC IP collisions.',
        'Deterministic Rollback Procedure: (1) If a newly associated secondary CIDR conflicts with downstream peering or on-prem routes, do not attach subnets or propagate it to TGW; immediately run `aws ec2 disassociate-vpc-cidr-block --association-id <assoc-id>` and release the IPAM allocation (`release-ipam-pool-allocation`); (2) Verify `describe-vpcs` and TGW route tables return to baseline.'
      ],
      cliConfigs: [
        {
          title: 'Provision Hierarchical AWS VPC IPAM Pools & Allocate Non-Overlapping Spoke VPC',
          platform: 'AWS CLI v2 (VPC IPAM & EC2)',
          code: `# 1. Create Regional Child Pool under Enterprise Private Top-Level Pool
aws ec2 create-ipam-pool \\
  --ipam-scope-id "$IPAM_PRIVATE_SCOPE_ID" \\
  --source-ipam-pool-id "$TOP_LEVEL_POOL_10_8_ID" \\
  --locale "us-east-1" \\
  --address-family ipv4 \\
  --allocation-default-netmask-length 22 \\
  --allocation-min-netmask-length 20 \\
  --allocation-max-netmask-length 24 \\
  --description "us-east-1 Regional Spoke Pool"

# 2. Provision regional CIDR slice into the child pool
aws ec2 provision-ipam-pool-cidr \\
  --ipam-pool-id "$USEAST1_POOL_ID" \\
  --cidr "10.64.0.0/12"

# 3. Create VPC allocated automatically from IPAM & associate RFC 6598 secondary CIDR for EKS Pods
aws ec2 create-vpc --ipv4-ipam-pool-id "$USEAST1_POOL_ID" --ipv4-netmask-length 22
aws ec2 associate-vpc-cidr-block --vpc-id "$VPC_ID" --cidr-block "100.64.0.0/18"`
        },
        {
          title: 'Audit IPAM Overlap, VPC CIDR Associations & Reserved Subnets (Read-Only)',
          platform: 'AWS CLI v2 (Read-Only Governance)',
          code: `# Check all active CIDR associations and states on target VPC
aws ec2 describe-vpcs --vpc-ids "$VPC_ID" \\
  --query "Vpcs[].{VPC:VpcId,Primary:CidrBlock,Assocs:CidrBlockAssociationSet[].{CIDR:CidrBlock,State:CidrBlockState.State,AssocId:AssociationId}}"

# Audit IPAM pool utilization, allocations & overlapping warnings
aws ec2 get-ipam-pool-cidrs --ipam-pool-id "$USEAST1_POOL_ID"
aws ec2 get-ipam-pool-allocations --ipam-pool-id "$USEAST1_POOL_ID"
aws ec2 get-ipam-resource-cidrs --ipam-scope-id "$IPAM_PRIVATE_SCOPE_ID" \\
  --filters Name=overlap-status,Values=overlapping`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `describe-vpcs` displays primary `10.64.0.0/22` (`associated`) alongside secondary `100.64.0.0/18` (`associated`). `get-ipam-pool-allocations` confirms contiguous `/22` assignment from `10.64.0.0/12`, while `get-ipam-resource-cidrs` filtered by `overlap-status=overlapping` returns zero colliding enterprise VPCs.',
      comparisonTable: {
        title: 'AWS VPC IPv4 Secondary CIDR & Addressing Strategy Matrix',
        headers: ['Addressing Choice', 'Permitted with Primary 10.0.0.0/8?', 'Routable Over TGW / DX?', 'Primary Enterprise Use Case'],
        rows: [
          ['Same RFC 1918 Block (e.g. 10.x)', 'Yes (up to quota 5, extendable to 50)', 'Yes (if non-overlapping)', 'Expanding exhausted application VPC subnets'],
          ['Different RFC 1918 (172.16 / 192.168)', 'No (Blocked by AWS validation)', 'N/A', 'Requires VPC rebuild or PrivateLink/NAT isolation'],
          ['RFC 6598 CGNAT (100.64.0.0/10)', 'Yes (must add RFC 1918 as primary first)', 'Only if non-overlapping; usually SNATed locally', 'EKS VPC CNI pod custom networking & Private NAT transit'],
          ['IPv6 ULA / GUA (/56 per VPC)', 'Yes (Dual-stack or IPv6-only subnets)', 'Yes (GUA via Egress-Only IGW / TGW)', 'Unlimited scale & eliminating NAT44 port exhaustion']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Running `associate-vpc-cidr-block` with `172.20.0.0/16` on a `10.64.0.0/20` VPC fails with `InvalidVpcRange` error.',
          causes: [
            'AWS prohibits associating a secondary CIDR from a different RFC 1918 block (`172.16/12` or `192.168/16`) when the VPC primary CIDR belongs to `10.0.0.0/8`.',
            'Or a VPC route table already contains a static/propagated route matching or more specific than the proposed secondary CIDR.'
          ],
          resolution: [
            'Request a secondary CIDR from the same `10.0.0.0/8` IPAM pool or use RFC 6598 (`100.64.0.0/10`) for pod/container/NAT space.',
            'Audit `describe-route-tables` for conflicting static routes before retrying association.'
          ]
        },
        {
          symptom: 'EKS pods assigned `100.64.x.x` IPs cannot reach on-premises databases over Direct Connect, even though worker nodes (`10.64.x.x`) succeed.',
          causes: [
            '`AWS_VPC_K8S_CNI_EXTERNALSNAT` was set to `true` without advertising `100.64.0.0/10` on-prem, or TGW/DX lacks return routes for the secondary CIDR.',
            'Multiple EKS VPCs reused identical `100.64.0.0/16` secondary blocks, causing return routing ambiguity on the shared hub.'
          ],
          resolution: [
            'Set `AWS_VPC_K8S_CNI_EXTERNALSNAT=false` (default) so worker nodes SNAT pod egress to node RFC 1918 ENI IPs for off-VPC/on-prem destinations.',
            'Keep `100.64.0.0/16` local to the VPC and excluded from TGW propagation.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does AWS block adding `172.16.0.0/16` as a secondary CIDR to a VPC whose primary CIDR is `10.10.0.0/16`, yet allows `100.64.0.0/16`?',
          a: 'AWS enforces cross-VPC and managed-service address partitioning rules that prevent mixing disparate RFC 1918 ranges inside a single VPC (`10/8`, `172.16/12`, `192.168/16`), and also blocks `172.31.0.0/16` and `198.19.0.0/16`. However, RFC 6598 (`100.64.0.0/10`) is explicitly permitted alongside an existing RFC 1918 primary block—making it the standard pattern for EKS custom pod networking and Private NAT transit subnets.',
          difficulty: 'Senior'
        },
        {
          q: 'In an AWS EKS cluster using secondary `100.64.0.0/16` subnets, what breaks if you create the VPC with `100.64.0.0/16` as the PRIMARY CIDR first?',
          a: 'AWS permits adding RFC 6598 (`100.64.0.0/10`) as a secondary CIDR to an RFC 1918 VPC, but forbids adding an RFC 1918 secondary CIDR to a VPC whose primary CIDR is non-RFC 1918 (`100.64.0.0/10` or public space). You would be unable to attach `10.x` node subnets later and would have to rebuild the VPC.',
          difficulty: 'Principal'
        },
        {
          q: 'How does AWS VPC IPAM prevent CIDR overlap across hundreds of autonomous product teams without manual spreadsheet tracking?',
          a: 'IPAM assigns a single Private Scope managed by the central Network account and shares sub-pools via AWS RAM. Built-in `overlap-status` auditing continuously imports live VPC/subnet CIDRs across all Organization accounts, while CloudFormation/Terraform allocate non-overlapping blocks programmatically via `ipv4-ipam-pool-id` with enforced min/max netmask guardrails.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Build a Two-Tier IPAM Hierarchy & Validate Secondary RFC 6598 Allocation',
        objectives: [
          'Configure a regional IPAM pool with `/20`–`/24` allocation guardrails.',
          'Validate permitted vs restricted secondary CIDR behavior on an RFC 1918 VPC.'
        ],
        steps: [
          'In an AWS sandbox account, create an IPAM Private Scope, a `/16` regional pool, and allocate a `/22` spoke VPC.',
          'Attempt (or verify via validation rules) associating a `172.16.0.0/24` secondary block vs a `100.64.0.0/22` block.',
          'Inspect `describe-vpcs` and `describe-route-tables` to confirm the unremovable `local` route installed for both primary and secondary CIDRs.',
          'Disassociate the test secondary CIDR and release the IPAM pool allocation cleanly.'
        ]
      },
      references: [
        {
          label: 'AWS VPC IPAM Official Documentation',
          url: 'https://docs.aws.amazon.com/vpc/latest/ipam/what-is-ipam.html'
        },
        {
          label: 'AWS VPC IPv4/IPv6 CIDR Block Association Restrictions',
          url: 'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-cidr-blocks.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 2. cloud-aws-igw-natgw-privatelink
  // ---------------------------------------------------------------------------
  addTopic(
    cloud,
    cloudArchCat,
    subAwsVpcTransit,
    {
      id: 'cloud-aws-igw-natgw-privatelink',
      title: 'IGW 1:1 Public IP Mapping, NAT Gateway Port Allocation vs Interface/Gateway VPC Endpoints',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Contrast IGW stateless 1:1 EIP mapping, NAT Gateway 55k-port-per-destination limits (and 8-EIP scaling), and Gateway vs Interface VPC Endpoints.',
      tags: ['AWS', 'IGW', 'NAT Gateway', 'SNAT Ports', 'VPC Endpoint', 'PrivateLink', 'Gateway Endpoint'],
      overview: 'Understanding the exact forwarding boundary between an Internet Gateway (IGW), NAT Gateway, Gateway VPC Endpoint, and Interface VPC Endpoint prevents silent internet drops, NAT port exhaustion outages, and runaway NAT data-processing bills. Unlike traditional perimeter firewalls, an AWS IGW performs stateless 1:1 public-to-private IP mapping directly on the AWS Hyperplane, while a regional/zonal NAT Gateway introduces strict 55,000-port-per-destination limits and `$0.045/GB` data charges.',
      keyConcepts: [
        {
          term: 'Internet Gateway (IGW) 1:1 Stateless Mapping',
          detail: 'An IGW is not a VM—it is horizontally scaled on the AWS VPC edge. An EC2 instance in a public subnet only sees its private IP inside the guest OS; the IGW rewrites source private IP <-> assigned Public IP / Elastic IP (1:1 NAT) only if the instance actually HAS a public IP/EIP AND its subnet route table routes `0.0.0.0/0 -> igw-...`.'
        },
        {
          term: 'NAT Gateway Port Allocation Limit (55,000 Connections/Dst)',
          detail: 'A single NAT Gateway Elastic IP supports up to **55,000 simultaneous connections to a single destination IP:port** (and you can attach up to **8 Elastic IPs** per NAT Gateway -> 440,000 connections to one destination). High-concurrency scraping, microservices calling one external API, or unpooled database clients quickly exhaust ports and trigger `ErrorPortAllocation` in CloudWatch.'
        },
        {
          term: 'Gateway VPC Endpoints (S3 & DynamoDB)',
          detail: 'Gateway Endpoints create a prefix-list route (`pl-... -> vpce-...`) directly in chosen VPC route tables. Traffic stays entirely within the AWS regional network with **$0.00/hour and $0.00/GB** processing cost—bypassing NAT Gateways and IGWs completely (note: accessible only within the VPC, never over TGW/DX/VPN).'
        },
        {
          term: 'Interface VPC Endpoints (AWS PrivateLink)',
          detail: 'Interface Endpoints provision Elastic Network Interfaces (ENIs) inside your subnets with private DNS overrides (`*.execute-api`, `ecr.api`, `secretsmanager`, custom NLBs). Unlike Gateway Endpoints, Interface Endpoints ARE reachable across Transit Gateway, Direct Connect, and Site-to-Site VPN—at hourly ENI + `$0.01/GB` processing costs.'
        }
      ],
      architectureDetails: [
        'Zonal Failure Isolation for NAT Gateways: A NAT Gateway resides inside a single Availability Zone. Placing one NAT Gateway in AZ-a and pointing AZ-b/AZ-c private route tables to it incurs cross-AZ data transfer charges (`$0.01/GB` each way) AND turns AZ-a into a single point of failure for AZ-b/AZ-c egress. Production architectures deploy one NAT Gateway per AZ with per-AZ private route tables.',
        'NAT Gateway Return-Path Symmetry Trap: Placing a NAT Gateway in a subnet whose route table points `0.0.0.0/0` to another NAT Gateway (or missing `igw-...`) breaks outbound connectivity immediately. Public NAT Gateways MUST sit in a public subnet (`0.0.0.0/0 -> igw-...`); Private NAT Gateways (`connectivity-type=private`) require no IGW and route via TGW/VGW.',
        'Preconditions Before Migrating Egress or Adding VPC Endpoints: Verify `enableDnsHostnames=true` and `enableDnsSupport=true` on the VPC before enabling Private DNS on Interface Endpoints; review S3 Bucket Policies and KMS Key Policies for `aws:SourceVpce` / `aws:SourceIp` restrictions (switching from NAT Gateway EIP to Gateway Endpoint changes the source identity seen by S3 from public EIP to private VPC/VPCE!).',
        'Operational Risk Warning: Adding a Gateway VPC Endpoint to a live route table alters the path for ALL S3/DynamoDB sessions in associated subnets—if an S3 bucket policy explicitly allows only the NAT Gateway public Elastic IP (`aws:SourceIp`), traffic immediately receives `403 AccessDenied` via the Gateway Endpoint until `aws:SourceVpce` or `aws:SourceVpc` is permitted.',
        'Deterministic Rollback Procedure: (1) If S3/AWS API calls fail after associating an Endpoint or Endpoint Policy, disassociate the VPC Route Table from the Gateway Endpoint (`modify-vpc-endpoint --remove-route-table-ids`) or disable `private-dns-enabled` on the Interface Endpoint (`modify-vpc-endpoint --no-private-dns-enabled`); (2) Confirm `0.0.0.0/0 -> nat-...` resumes cleanly and flush OS/VPC DNS caches.'
      ],
      cliConfigs: [
        {
          title: 'Scale NAT Gateway Secondary EIPs & Attach S3 Gateway / Interface Endpoints',
          platform: 'AWS CLI v2 (VPC Egress & Endpoints)',
          code: `# 1. Associate secondary Elastic IP to an existing NAT Gateway to expand 55k -> 110k dst ports
aws ec2 associate-address --allocation-id "$EIP_ALLOC_2" --network-interface-id "$NAT_ENI_ID"
# Or native NAT Gateway secondary IP association:
aws ec2 associate-nat-gateway-address \\
  --nat-gateway-id "$NAT_GW_ID" \\
  --allocation-ids "$EIP_ALLOC_2"

# 2. Attach free S3 Gateway Endpoint to private per-AZ route tables
aws ec2 create-vpc-endpoint \\
  --vpc-id "$VPC_ID" \\
  --service-name "com.amazonaws.us-east-1.s3" \\
  --vpc-endpoint-type Gateway \\
  --route-table-ids "$PRIV_RTB_AZA" "$PRIV_RTB_AZB"

# 3. Create Interface Endpoint with Private DNS enabled for ECR/Secrets Manager
aws ec2 create-vpc-endpoint \\
  --vpc-id "$VPC_ID" \\
  --vpc-endpoint-type Interface \\
  --service-name "com.amazonaws.us-east-1.secretsmanager" \\
  --subnet-ids "$PRIV_SUBNET_AZA" "$PRIV_SUBNET_AZB" \\
  --security-group-ids "$VPCE_SG_ID" \\
  --private-dns-enabled`
        },
        {
          title: 'Diagnose NAT Port Allocation Errors & Route Precedence (Read-Only)',
          platform: 'AWS CLI v2 (CloudWatch & Route Inspection)',
          code: `# 1. Query NAT Gateway ErrorPortAllocation & ActiveConnectionCount metrics
aws cloudwatch get-metric-statistics \\
  --namespace AWS/NATGateway \\
  --metric-name ErrorPortAllocation \\
  --dimensions Name=NatGatewayId,Value="$NAT_GW_ID" \\
  --start-time "$(date -u -d '1 hour ago' +%Y-%m-%dT%H:%M:%SZ)" \\
  --end-time "$(date -u +%Y-%m-%dT%H:%M:%SZ)" \\
  --period 60 --statistics Sum

# 2. Inspect Gateway vs Interface Endpoint associations and Route Tables
aws ec2 describe-nat-gateways --nat-gateway-ids "$NAT_GW_ID"
aws ec2 describe-route-tables --route-table-ids "$PRIV_RTB_AZA" \\
  --query "RouteTables[].Routes[].{Dest:DestinationCidrBlock,Prefix:DestinationPrefixListId,Nat:NatGatewayId,Gw:GatewayId,State:State}"`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `describe-route-tables` for `$PRIV_RTB_AZA` displays `pl-63a5400a -> vpce-...` (`active`) for S3 alongside `0.0.0.0/0 -> nat-...` (`active`) in AZ-a. CloudWatch `ErrorPortAllocation` returns `Sum: 0` after expanding NAT Gateway with a second Elastic IP (`associate-nat-gateway-address`), doubling concurrent destination port capacity from 55,000 to 110,000.',
      comparisonTable: {
        title: 'AWS Internet & Service Egress Primitives Comparison',
        headers: ['Component', 'Reachable from On-Prem?', 'Throughput / Port Bottleneck', 'Cost Model & Key Trap'],
        rows: [
          ['Internet Gateway (IGW)', 'No (Direct VPC public subnets only)', 'Horizontally scaled; no NAT port cap', 'Free; instance MUST have Public IP/EIP + `0.0.0.0/0 -> igw`'],
          ['NAT Gateway (Public)', 'Via TGW/Central Egress VPC only', '55k connections/dst/EIP (max 8 EIPs); up to 100 Gbps', 'Hourly + `$0.045/GB`; single-AZ failure domain'],
          ['Gateway Endpoint (S3/DDB)', 'No (VPC local only)', 'No bandwidth/port cap; AWS backbone', '`$0/hr` and `$0/GB`; breaks `aws:SourceIp` public IP bucket rules'],
          ['Interface Endpoint (PrivateLink)', 'Yes (over TGW / DX / VPN)', 'Up to 100 Gbps burst per ENI AZ', 'Hourly/AZ + `$0.01/GB`; requires Private DNS + SG port 443']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Microservices in private subnets intermittently fail outbound HTTPS calls to a single external payment API while other internet destinations work normally.',
          causes: [
            'NAT Gateway `ErrorPortAllocation` exhausted the 55,000 simultaneous connection limit toward that single destination IP:port.',
            'Application leaks HTTP keepalive/TIME_WAIT sockets or disables connection pooling.'
          ],
          resolution: [
            'Check CloudWatch `AWS/NATGateway` `ErrorPortAllocation` and `ConnectionAttemptCount` metrics.',
            'Associate up to 8 Elastic IPs to the NAT Gateway (`associate-nat-gateway-address`) or deploy per-AZ NAT Gateways + HTTP connection pooling.'
          ]
        },
        {
          symptom: 'After adding an S3 Gateway VPC Endpoint to private route tables, ECS/EC2 jobs suddenly receive `403 AccessDenied` from S3.',
          causes: [
            'Target S3 bucket policy whitelisted the NAT Gateway public Elastic IP via `aws:SourceIp`, which no longer matches once traffic switches onto the private Gateway Endpoint.',
            'Or the Gateway Endpoint Policy itself omits `s3:GetObject` / `s3:PutObject` for that bucket.'
          ],
          resolution: [
            'Update the S3 Bucket Policy to permit `aws:SourceVpce` or `aws:SourceVpc` (instead of relying solely on public NAT EIPs).',
            'If immediate mitigation is required, temporarily remove the private route table ID from the Gateway Endpoint (`modify-vpc-endpoint`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can an EC2 instance inside a public subnet (`0.0.0.0/0 -> igw-...`) with permissive Security Groups and NACLs still have zero internet egress?',
          a: 'An AWS Internet Gateway only performs 1:1 stateless NAT if the ENI has an assigned Public IPv4 address or Elastic IP. If an instance is launched in a public subnet without `AssociatePublicIpAddress=true` (and no EIP), the IGW drops outbound packets from its private RFC 1918 IP because it has no public mapping.',
          difficulty: 'Senior'
        },
        {
          q: 'Why do on-premises servers over Direct Connect fail to use an S3 Gateway VPC Endpoint inside a connected Hub VPC, and how do you solve it?',
          a: 'Gateway VPC Endpoints inject prefix-list routes only inside local VPC route tables and cannot be advertised or traversed from outside the VPC (DX, VPN, TGW). To access S3 privately from on-premises over Direct Connect/VPN, deploy an **AWS PrivateLink Interface Endpoint for S3** inside the Hub/Shared-Services VPC (`com.amazonaws.<region>.s3`) with Private DNS or private endpoint DNS names.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Correlate NAT Gateway Port Limits & Verify S3 Gateway Endpoint Routing',
        objectives: [
          'Inspect VPC route table prefix-list precedence for an S3 Gateway Endpoint over `0.0.0.0/0 -> nat`.',
          'Query NAT Gateway CloudWatch port exhaustion metrics and secondary EIP attachment.'
        ],
        steps: [
          'In a sandbox VPC with public and private subnets, deploy a NAT Gateway in AZ-a and verify `0.0.0.0/0 -> igw` on the public subnet.',
          'Attach an S3 Gateway VPC Endpoint to the private route table and verify the `pl-...` prefix-list route appears automatically.',
          'Inspect `ErrorPortAllocation` and `PacketsDropCount` in CloudWatch, and document the `aws:SourceIp` vs `aws:SourceVpce` bucket-policy migration check.'
        ]
      },
      references: [
        {
          label: 'AWS VPC Internet Gateway Architecture & 1:1 NAT',
          url: 'https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html'
        },
        {
          label: 'AWS NAT Gateway Port Allocation & Scaling Guide',
          url: 'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html'
        },
        {
          label: 'AWS PrivateLink & VPC Endpoint Concepts',
          url: 'https://docs.aws.amazon.com/vpc/latest/privatelink/concepts.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 3. cloud-aws-tgw-rt-propagation
  // ---------------------------------------------------------------------------
  addTopic(
    cloud,
    cloudArchCat,
    subAwsVpcTransit,
    {
      id: 'cloud-aws-tgw-rt-propagation',
      title: 'AWS Transit Gateway Route Tables, Associations vs Propagations, Blackhole Routes & RAM Sharing',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Enforce strict multi-tenant segmentation across Transit Gateway domains using Association vs Propagation separation, explicit blackhole guardrails, and AWS RAM cross-account sharing.',
      tags: ['AWS', 'Transit Gateway', 'TGW', 'RAM Sharing', 'Blackhole Route', 'Segmentation', 'Multi-Account'],
      overview: 'An AWS Transit Gateway (TGW) with its default single route table turns every attached VPC into a flat any-to-any network. Enterprise landing zones disable `default-route-table-association` and `default-route-table-propagation`, designing isolated TGW Route Tables (e.g., `Prod`, `NonProd`, `SharedServices`, `Inspection`) governed by explicit **Associations** (where packets enter), selective **Propagations** (which prefixes are learned), static **Blackhole** safety rails, and **AWS Resource Access Manager (RAM)** cross-account sharing.',
      keyConcepts: [
        {
          term: 'Association (Ingress Lookup) vs Propagation (Prefix Advertisement)',
          detail: 'Each TGW attachment can be **associated** with AT MOST ONE TGW Route Table—determining which table performs the route lookup when packets arrive from that VPC/VPN/DX. Conversely, an attachment can **propagate** its CIDR/BGP prefixes into ZERO, ONE, or MANY TGW Route Tables.'
        },
        {
          term: 'Static Blackhole Routes for Tenant Isolation',
          detail: 'Even if a spoke VPC route table or BGP neighbor accidentally propagates an aggregate or unauthorized prefix, adding a static `blackhole` route (e.g., `10.90.0.0/16 -> blackhole` inside the `NonProd` TGW route table, or supernet guardrails) drops cross-environment leaks deterministically at the TGW forwarding plane.'
        },
        {
          term: 'VPC Subnet Route Table vs TGW Route Table Separation',
          detail: 'Remember the two independent lookups: (1) Inside the Spoke VPC subnet route table, RFC 1918 (`10.0.0.0/8`) must point to `tgw-...`, AND (2) Inside the TGW Route Table, return traffic must have a propagated or static route back to the Spoke Attachment. Both must align for bidirectional flow.'
        },
        {
          term: 'AWS RAM Cross-Account TGW Sharing & Attachment Acceptance',
          detail: 'The central Network account shares the TGW via AWS Resource Access Manager (`ram`) to Organization OUs. Spoke accounts create their VPC attachment referencing the shared TGW; unless `AutoAcceptSharedAttachments=enable` is set, the Network account must explicitly accept each attachment before associating it with a segmented TGW route table.'
        }
      ],
      architectureDetails: [
        'Segmentation Pattern (Hub-and-Shared-Services without Inspection vs with Inspection): Associate `Prod-Spokes` to `RT-Prod`, `NonProd-Spokes` to `RT-NonProd`, and `Shared-Services` (DNS/AD) to `RT-Shared`. Propagate ONLY `Shared-Services` + `DX-Gateway` into `RT-Prod` and `RT-NonProd`, while propagating `Prod` + `NonProd` + `DX` into `RT-Shared`. Result: `Prod` and `NonProd` reach `Shared-Services` and On-Prem, while `Prod <-> NonProd` stays completely isolated.',
        'Cross-Account TGW Attachment Subnet Placement & AZ Symmetry: TGW places an Elastic Network Interface inside ONE subnet per selected Availability Zone in each Spoke VPC (dedicated `/28` TGW attachment subnets). Even if a spoke subnet lacks workloads in AZ-c, failing to attach AZ-c causes cross-AZ TGW hops or blackholes if workloads later launch in AZ-c.',
        'Preconditions Before Modifying TGW Associations or Propagations: Disable `DefaultRouteTableAssociation` and `DefaultRouteTablePropagation` at TGW creation (or manually disassociate attachments from the default table before migration); verify `AutoAcceptSharedAttachments` policy; and audit overlapping spoke CIDRs before enabling propagation into any shared table.',
        'Operational Risk Warning: In an un-isolated TGW, enabling propagation of a new M&A VPC carrying a duplicate CIDR into a shared TGW route table silently blackholes or hijacks existing production routes; furthermore, replacing an attachment’s associated TGW route table briefly drops transit packets until the new association becomes `associated`.',
        'Deterministic Rollback Procedure: (1) Snapshot current TGW associations, propagations, and static/blackhole routes (`get-transit-gateway-route-table-associations`, `search-transit-gateway-routes`); (2) If a cutover breaks reachability or leaks traffic between tenants, immediately insert a specific `create-transit-gateway-route --blackhole` guardrail or restore the prior `associate-transit-gateway-route-table` mapping and verify via `search-transit-gateway-routes`.'
      ],
      cliConfigs: [
        {
          title: 'Create Isolated TGW Route Tables, Disable Defaults & Enforce Blackhole Guardrail',
          platform: 'AWS CLI v2 (Transit Gateway Segmentation)',
          code: `# 1. Create Segmented TGW with automatic default association/propagation disabled
aws ec2 create-transit-gateway \\
  --description "Enterprise-Segmented-TGW" \\
  --options DefaultRouteTableAssociation=disable,DefaultRouteTablePropagation=disable,AutoAcceptSharedAttachments=enable

# 2. Associate Prod Spoke with RT-Prod and propagate ONLY to RT-Shared (isolating NonProd)
aws ec2 associate-transit-gateway-route-table \\
  --transit-gateway-route-table-id "$RT_PROD_ID" \\
  --transit-gateway-attachment-id "$PROD_SPOKE_ATT_ID"

aws ec2 enable-transit-gateway-route-table-propagation \\
  --transit-gateway-route-table-id "$RT_SHARED_ID" \\
  --transit-gateway-attachment-id "$PROD_SPOKE_ATT_ID"

# 3. Install deterministic Blackhole route inside RT-NonProd blocking Prod supernet
aws ec2 create-transit-gateway-route \\
  --destination-cidr-block "10.64.0.0/14" \\
  --transit-gateway-route-table-id "$RT_NONPROD_ID" \\
  --blackhole`
        },
        {
          title: 'Audit TGW Associations, Propagations & Longest-Prefix Lookup (Read-Only)',
          platform: 'AWS CLI v2 (Read-Only TGW Inspection)',
          code: `# Verify which attachments enter which TGW Route Table
aws ec2 get-transit-gateway-route-table-associations \\
  --transit-gateway-route-table-id "$RT_PROD_ID"

# Verify which attachments advertise prefixes into RT-Prod
aws ec2 get-transit-gateway-route-table-propagations \\
  --transit-gateway-route-table-id "$RT_PROD_ID"

# Perform longest-prefix match check inside RT-NonProd to verify blackhole vs active path
aws ec2 search-transit-gateway-routes \\
  --transit-gateway-route-table-id "$RT_NONPROD_ID" \\
  --filters "Name=route-search.longest-prefix-match,Values=10.64.12.5/32"`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `get-transit-gateway-route-table-associations` confirms `$PROD_SPOKE_ATT_ID` associated exclusively with `$RT_PROD_ID`. `search-transit-gateway-routes` inside `$RT_NONPROD_ID` for `10.64.12.5/32` matches `DestinationCidrBlock: 10.64.0.0/14, Type: static, State: blackhole`, proving deterministic L3 isolation between Prod and NonProd domains.',
      comparisonTable: {
        title: 'AWS Transit Gateway Routing Primitives & Isolation Behavior',
        headers: ['TGW Mechanism', 'Cardinality per Attachment', 'Direction / Forwarding Effect', 'Operational Pitfall'],
        rows: [
          ['Route Table Association', 'Max 1 per Attachment', 'Selects TGW table queried on ingress INTO TGW', 'Forgetting to disassociate from Default RT leaves flat access'],
          ['Route Table Propagation', '0 to N tables per Attachment', 'Installs attachment CIDR/BGP into target TGW tables', 'Propagating into wrong table causes silent asymmetric bypass'],
          ['Static Blackhole Route', 'Per destination CIDR in TGW RT', 'Explicitly drops matching packets at TGW lookup', 'Overrides broader aggregate routes (`0.0.0.0/0`) cleanly'],
          ['AWS RAM Sharing', 'Org / OU / Account level', 'Allows spoke accounts to attach VPCs to central TGW', 'Spokes cannot edit central TGW RTs (enforces Network governance)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Shared-Services (`10.100.0.0/16`) receives TCP SYN from a newly attached Prod Spoke (`10.65.4.0/22`), yet the Prod Spoke never receives SYN-ACK.',
          causes: [
            'The Prod Spoke attachment was associated with `RT-Prod` (which has `Shared-Services` propagated), but forgot to enable propagation FROM the Prod Spoke INTO `RT-Shared`.',
            'Or the Shared-Services VPC subnet route table routes `10.0.0.0/8` to a local NAT/peering instead of `tgw-...`.'
          ],
          resolution: [
            'Run `search-transit-gateway-routes` on `RT-Shared` for `10.65.4.5/32`; enable propagation from `$PROD_SPOKE_ATT_ID` into `$RT_SHARED_ID`.',
            'Audit `describe-route-tables` inside the Shared-Services VPC to ensure `10.0.0.0/8 -> tgw-...` is present and active.'
          ]
        },
        {
          symptom: 'A spoke account created a TGW VPC attachment via AWS RAM, yet traffic fails because the attachment remains stuck in `pendingAcceptance`.',
          causes: [
            '`AutoAcceptSharedAttachments` is disabled on the TGW in the central Network account.',
            'Automated EventBridge / Terraform acceptance pipeline failed or lacked IAM permissions.'
          ],
          resolution: [
            'Run `aws ec2 accept-transit-gateway-vpc-attachment` in the central Network account.',
            'Immediately associate and propagate the accepted attachment to its designated environment TGW route table.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'If a newly onboarded spoke VPC can reach Central DNS (`10.100.0.10`) ONLY outbound (DNS queries arrive in packet captures on the DNS server), why is return traffic failing at the Transit Gateway?',
          a: 'In TGW, **Association** governs outbound lookup from the spoke (`RT-Prod` knows `10.100.0.0/16 -> SharedServices-Att`), whereas **Propagation** governs return reachability inside the destination’s associated route table (`RT-Shared`). If you associated the new spoke with `RT-Prod` and propagated `SharedServices` into `RT-Prod`, but forgot to propagate the new spoke CIDR into `RT-Shared`, the DNS reply enters `RT-Shared` and drops for lack of a route back.',
          difficulty: 'Principal'
        },
        {
          q: 'Why do enterprise TGW designs add explicit `blackhole` routes for RFC 1918 supernets even when `RT-NonProd` already lacks propagations for `Prod`?',
          a: 'Defense in depth: if an engineer later attaches a default route (`0.0.0.0/0 -> Inspection/Egress`) to `RT-NonProd` or connects Direct Connect Gateway advertising `10.0.0.0/8` from on-prem, non-prod packets destined to an unpropagated `Prod` CIDR would match `0.0.0.0/0` or `10.0.0.0/8` and hairpin unnecessarily. Specific `blackhole` routes drop cross-tenant traffic deterministically at TGW ingress.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Segmented Transit Gateway Matrix with Blackhole Guardrail',
        objectives: [
          'Build separate `RT-Prod`, `RT-NonProd`, and `RT-Shared` tables with defaults disabled.',
          'Validate bidirectional reachability to `Shared` and deterministic blackhole drops between `Prod` and `NonProd`.'
        ],
        steps: [
          'Create a TGW with `DefaultRouteTableAssociation=disable` and `DefaultRouteTablePropagation=disable` in a lab account (or draw exact route tables in a design worksheet).',
          'Associate `Spoke-Prod`, `Spoke-NonProd`, and `Spoke-Shared` to their respective tables and wire asymmetric propagations exclusively through `RT-Shared`.',
          'Install `blackhole` routes in `RT-Prod` for `NonProd` CIDRs and vice versa, then verify with `search-transit-gateway-routes` and AWS VPC Reachability Analyzer.'
        ]
      },
      references: [
        {
          label: 'AWS Transit Gateway Route Tables, Associations & Propagations',
          url: 'https://docs.aws.amazon.com/vpc/latest/tgw/tgw-route-tables.html'
        },
        {
          label: 'Sharing AWS Transit Gateways Across Accounts with AWS RAM',
          url: 'https://docs.aws.amazon.com/vpc/latest/tgw/tgw-sharing.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 4. cloud-aws-dx-vif-bgp-bfd
  // ---------------------------------------------------------------------------
  addTopic(
    cloud,
    cloudArchCat,
    subAwsHybridWan,
    {
      id: 'cloud-aws-dx-vif-bgp-bfd',
      title: 'AWS Direct Connect Private vs Transit VIFs, MACsec, BGP AS-Path/Community Preference & BFD Failover',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Engineer active/active or active/passive Direct Connect resiliency using Transit VIFs, L2 MACsec (CKN/CAK), AWS 7224:7x00 BGP communities, and sub-second BFD failover.',
      tags: ['AWS', 'Direct Connect', 'Transit VIF', 'Private VIF', 'MACsec', 'BGP Communities', 'BFD', 'DXGW'],
      overview: 'AWS Direct Connect (DX) provides dedicated 1G–100G fiber connectivity between colocation customer routers and AWS DX endpoints. Designing carrier-grade hybrid resiliency requires understanding when to choose **Private VIF** (single VPC VGW) vs **Transit VIF** (multi-VPC Transit Gateway via DX Gateway), securing wire-rate traffic with **IEEE 802.1AE MACsec**, steering inbound AWS return traffic deterministically via **Longest Prefix Match -> LocalPref BGP Communities (`7224:7100`–`7300`) -> AS-Path**, and pairing **Bidirectional Forwarding Detection (BFD)** with SiteLink/dual DX locations for sub-second failover.',
      keyConcepts: [
        {
          term: 'Private VIF vs Transit VIF vs Public VIF',
          detail: 'A **Private VIF** connects to a single VPC Virtual Private Gateway (or up to 20 VPCs via DX Gateway without TGW transit). A **Transit VIF** connects ONLY to a Direct Connect Gateway (`dxgw`) attached to up to 6 Transit Gateways—supporting jumbo frames (`8500` bytes on TGW vs `1500` on Private/Public VIFs unless Private VIF jumbo `9001` is set). A **Public VIF** advertises AWS public service prefixes (`S3`, `DynamoDB`, Site-to-Site VPN endpoints).'
        },
        {
          term: 'AWS BGP Path Selection & Inbound Communities (7224:7100 / 7200 / 7300)',
          detail: 'AWS evaluates inbound paths to on-premises in strict order: (1) Longest Prefix Match; (2) AWS Local Preference via BGP Communities (`7224:7300` High, `7224:7200` Medium, `7224:7100` Low—useful across multiple DX links in the same region); (3) AS-Path length; (4) Origin/MED. Note: Private/Transit VIFs drop customer announcements exceeding **100 BGP prefixes** (`200` for Direct Connect + DXGW? Wait: max **200** prefixes from AWS->customer on Transit VIF and **100** from customer->AWS; exceeding resets the BGP session!).'
        },
        {
          term: 'Direct Connect MACsec (IEEE 802.1AE Link Encryption)',
          detail: 'Available on **10G and 100G Dedicated Connections** (not Hosted Connections under 10G), MACsec encrypts Layer 2 frames hop-by-hop between your colocation router and the AWS DX hardware port using pre-shared CKN/CAK keys stored in AWS Secrets Manager (`must-encrypt` vs `should-encrypt` mode).'
        },
        {
          term: 'Async BFD Failover & DX Resilient Toolkit Tiers',
          detail: 'Default BGP hold time on AWS DX is **90 seconds** (`30s` keepalive), causing multi-minute blackholes on dark-fiber/carrier cuts that keep local copper/SFP link UP. Enabling **Asynchronous BFD** (`300ms` interval × `3` multiplier = `<1s` detection) on your customer router automatically activates AWS-side BFD on the DX endpoint.'
        }
      ],
      architectureDetails: [
        '100-Prefix BGP Hard Limit Trap on Customer-to-AWS VIFs: AWS immediately tears down the BGP session (`NOTIFICATION Cease / Maximum Number of Prefixes Reached`) if your on-premises router advertises >100 prefixes on a Private or Transit VIF! Always aggregate on-premises subnets into clean `/16`–`/20` summary routes via a BGP prefix-list and set `maximum-prefixes` safeguards on the customer edge.',
        'Active/Passive vs Active/Active Deterministic Routing: To enforce Primary DX-Location-A and Standby DX-Location-B across the same AWS Region, rely on AWS Community `7224:7300` (High) on Location-A and `7224:7100` (Low) on Location-B rather than AS-Path prepending alone—and match your outbound on-premises `local-preference` so flows stay symmetric across stateful on-prem firewalls.',
        'Preconditions Before Modifying DX BGP, Communities, or MACsec: Confirm redundant DX locations (`>=2` distinct DX locations / carriers for Maximum Resiliency SLA), verify `AllowedPrefixes` list on the Transit Gateway -> DX Gateway association covers all VPC supernets, and stage MACsec in `should-encrypt` mode before switching to strict `must-encrypt` once `LinkState=up` is confirmed.',
        'Operational Risk Warning: Advertising more specific `/24` routes out of a backup VPN or secondary DX circuit overrides `AS-Path` prepending AND `7224:7300` BGP communities on the primary 10G DX circuit because **Longest Prefix Match always wins first**; similarly, rotating MACsec CKN/CAK keys with mismatched CKN hex lengths drops the physical DX link immediately.',
        'Deterministic Rollback Procedure: (1) Keep an outbound `route-map` backup on the colocation router before changing communities, summaries, or BFD timers; (2) If BGP resets or traffic shifts asymmetrically after policy changes, immediately revert the BGP `route-map` and `soft-reconfiguration` / `clear ip bgp ... soft out`, or temporarily switch DX MACsec from `must-encrypt` back to `should-encrypt` (`update-direct-connect-gateway` / `associate-mac-sec-key`) to restore link forwarding.'
      ],
      cliConfigs: [
        {
          title: 'AWS DX Transit VIF + DXGW Inspection & MACsec Key Association',
          platform: 'AWS CLI v2 (Direct Connect & DX Gateway)',
          code: `# 1. Inspect Direct Connect Connection status, MACsec encryption state & MTU
aws directconnect describe-connections --connection-id "$DX_CONN_ID"

# 2. Associate MACsec CKN/CAK (stored in AWS Secrets Manager) on 10G/100G Dedicated DX
aws directconnect associate-mac-sec-key \\
  --connection-id "$DX_CONN_ID" \\
  --secret-arn "$SECRETS_MGR_CKN_CAK_ARN"

# 3. Inspect Transit VIF BGP peers, ASNs, MTU (8500) & DX Gateway Allowed Prefixes
aws directconnect describe-virtual-interfaces --virtual-interface-id "$TRANSIT_VIF_ID"
aws directconnect describe-direct-connect-gateway-associations \\
  --direct-connect-gateway-id "$DXGW_ID"`
        },
        {
          title: 'Customer Edge Router BGP Policy: 7224:7300 Community, <100 Prefix Guard & BFD',
          platform: 'Cisco IOS-XE / FRR Customer Colocation Router',
          code: `router bgp 65100
 neighbor 169.254.10.1 remote-as 64512
 neighbor 169.254.10.1 password <DX_BGP_MD5_KEY>
 neighbor 169.254.10.1 fall-over bfd
 !
 address-family ipv4 unicast
  neighbor 169.254.10.1 route-map RM-TO-AWS-PRIMARY out
  neighbor 169.254.10.1 maximum-prefix 200 80
 exit-address-family
!
ip prefix-list PL-ONPREM-SUMMARIES seq 10 permit 10.10.0.0/16
ip prefix-list PL-ONPREM-SUMMARIES seq 20 permit 10.20.0.0/16
!
route-map RM-TO-AWS-PRIMARY permit 10
 match ip address prefix-list PL-ONPREM-SUMMARIES
 ! Signal AWS High Local Preference (7224:7300) for inbound AWS->OnPrem symmetry
 set community 7224:7300 additive
!
interface TenGigabitEthernet0/0/0.101
 encapsulation dot1Q 101
 ip address 169.254.10.2 255.255.255.252
 bfd interval 300 min_rx 300 multiplier 3`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `describe-virtual-interfaces` shows `virtualInterfaceType: transit`, `mtu: 8500`, and `bgpPeers[].bgpStatus: up`. Customer router `show bfd neighbors` reports `Up` (`300ms x 3`), `show bgp summary` confirms `<=100` summary prefixes advertised with community `7224:7300`, and MACsec encryption state reads `up` with `encryptionMode: must_encrypt`.',
      comparisonTable: {
        title: 'AWS Direct Connect VIF & Resiliency Feature Matrix',
        headers: ['Feature / VIF Type', 'Target AWS Gateway', 'Max Customer->AWS Prefixes', 'MTU & Key Architectural Note'],
        rows: [
          ['Private VIF', 'VGW or DXGW (up to 20 VPCs)', '100 prefixes (session resets if exceeded)', '1500 or 9001 jumbo; no TGW transit or cross-VPC transitive routing'],
          ['Transit VIF', 'DXGW -> up to 6 Transit Gateways', '100 prefixes (AWS->Cust max 200 via DXGW)', '1500 or 8500 jumbo; standard enterprise hub pattern'],
          ['Public VIF', 'AWS Public Services / VPN endpoints', '1000 prefixes (requires owned public ASN/IPs)', '1500 MTU only; carries AWS S3 / DynamoDB / VPN public endpoints'],
          ['MACsec (802.1AE)', '10G / 100G Dedicated DX Ports only', 'N/A (Layer 2 encryption)', 'Not supported on <10G Hosted VIFs; pair with CKN/CAK rotation']
        ]
      },
      troubleshooting: [
        {
          symptom: 'BGP over Direct Connect Transit VIF drops intermittently every few minutes with `NOTIFICATION Cease / Maximum Prefix` in customer router logs.',
          causes: [
            'On-premises OSPF/BGP redistribution leaked >100 host or `/24` routes onto the VIF, breaching AWS’s hard 100-prefix limit.',
            'Filter `RM-TO-AWS` lacked an explicit prefix-list summary boundary.'
          ],
          resolution: [
            'Apply strict outbound BGP summary prefix-lists (`<=100` routes, ideally 5–20 supernets) before clearing BGP.',
            'Use `show ip bgp neighbors 169.254.10.1 advertised-routes` to verify count before re-enabling.'
          ]
        },
        {
          symptom: 'Primary 10G DX circuit has `7224:7300` High-Pref community, yet AWS still routes traffic to a specific plant subnet over the backup VPN or secondary DX.',
          causes: [
            'Backup path advertises a more specific prefix (e.g., `/24`) than the primary DX summary (`/16`), winning on Longest Prefix Match before communities are evaluated.',
            'Or `AllowedPrefixes` on the DXGW->TGW association omits the specific VPC block.'
          ],
          resolution: [
            'Ensure identical prefix lengths across primary DX, secondary DX, and Site-to-Site VPN backups.',
            'Verify DXGW `AllowedPrefixes` includes all target VPC supernets and confirm effective TGW routes.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does AWS Direct Connect drop the BGP session completely when a customer advertises 101 prefixes on a Private or Transit VIF?',
          a: 'AWS enforces a hard 100-prefix limit on customer-advertised IPv4 BGP routes per Private/Transit VIF to protect DX edge router control planes. Once the 101st prefix arrives, AWS immediately sends a BGP NOTIFICATION and tears down the peering—causing a total hybrid outage until you summarize below 100 routes.',
          difficulty: 'Principal'
        },
        {
          q: 'In AWS Direct Connect, if Link A advertises `10.50.0.0/16` with BGP community `7224:7300` (High Preference) and Link B advertises `10.50.10.0/24` with `7224:7100` (Low Preference), which link does AWS choose for `10.50.10.5`?',
          a: 'AWS chooses Link B (`7224:7100`), because Longest Prefix Match (`/24` beats `/16`) is always evaluated BEFORE Local Preference / AWS BGP communities (`7224:7x00`). Always advertise identical prefix granularities when controlling active/passive failover with communities or AS-Path prepending.',
          difficulty: 'Principal'
        },
        {
          q: 'What is the operational difference between `should-encrypt` and `must-encrypt` when rolling out MACsec on a 10G AWS Direct Connect circuit?',
          a: 'In `should-encrypt` mode, MKA negotiates MACsec if both sides possess matching CKN/CAK keys, but falls back to unencrypted forwarding if keys mismatch—ideal during maintenance validation. In `must-encrypt` mode, any MKA failure or key mismatch immediately blocks all traffic on the link until keys align.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Direct Connect BGP Community Steering, 100-Prefix Guard & BFD Check',
        objectives: [
          'Verify Transit VIF `AllowedPrefixes`, MTU (`8500`), and `7224:7300` community policy.',
          'Validate BFD fast-failover configuration alongside prefix-list summarization.'
        ],
        steps: [
          'Draft a two-location DX architecture (Location-A Primary `7224:7300`, Location-B Secondary `7224:7100`) summarizing 40 internal `/24` subnets into 4 `/19` aggregates.',
          'Verify on a FRR/IOS-XE lab peer that `bfd interval 300 min_rx 300 multiplier 3` transitions `show bfd peers` to `Up`.',
          'Audit `describe-virtual-interfaces` and `describe-direct-connect-gateway-associations` CLI queries and confirm rollback steps for an unexpected prefix-limit reset.'
        ]
      },
      references: [
        {
          label: 'AWS Direct Connect Virtual Interfaces (Private, Transit, Public)',
          url: 'https://docs.aws.amazon.com/directconnect/latest/UserGuide/WorkingWithVirtualInterfaces.html'
        },
        {
          label: 'AWS Direct Connect Routing, BGP Communities & BFD',
          url: 'https://docs.aws.amazon.com/directconnect/latest/UserGuide/routing-and-bgp.html'
        },
        {
          label: 'AWS Direct Connect IEEE 802.1AE MACsec Encryption',
          url: 'https://docs.aws.amazon.com/directconnect/latest/UserGuide/security-macsec.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 5. cloud-aws-network-firewall-suricata
  // ---------------------------------------------------------------------------
  addTopic(
    cloud,
    cloudSecObsCat,
    subAwsNfw,
    {
      id: 'cloud-aws-network-firewall-suricata',
      title: 'AWS Network Firewall Distributed vs Centralized Inspection, Stateful Suricata Ordering & TLS Caveats',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Architect AWS Network Firewall across TGW Inspection VPCs vs distributed edge VPCs, avoid Action-Order drop traps with Suricata Strict Order, and scope TLS inspection.',
      tags: ['AWS', 'Network Firewall', 'ANFW', 'Suricata', 'Strict Order', 'TLS Inspection', 'Appliance Mode'],
      overview: 'AWS Network Firewall (ANFW) delivers managed, auto-scaling L3–L7 Suricata-compatible stateful inspection without managing EC2 firewall appliances. However, enterprise outages routinely trace back to misunderstanding its two-stage pipeline (**Stateless -> Stateful**), choosing **Action Order** instead of **Strict Order** for stateful rule groups, misconfiguring **Default Drop Established** actions before HTTP/TLS headers arrive, or deploying TLS decryption without accounting for certificate pinning and asymmetric routing.',
      keyConcepts: [
        {
          term: 'Distributed Edge VPC vs Centralized TGW Inspection VPC',
          detail: 'In **Distributed Mode**, each VPC with an IGW inserts ANFW endpoints directly between the IGW (`Ingress Routing` edge association) and Public/NAT subnets—ideal for isolated public apps needing zero TGW fees. In **Centralized Mode**, a single Inspection VPC behind TGW (`ApplianceModeSupport=enable`) inspects East-West, Egress, and Hybrid DX flows identically to GWLB.'
        },
        {
          term: 'Stateless Engine vs Stateful Suricata Engine',
          detail: 'Every packet first hits the **Stateless Engine** (fast 5-tuple match: `pass`, `drop`, or `forward to stateful`). Warning: setting a stateless rule to `pass` skips stateful Suricata inspection completely (including domain filtering!), and stateless rules do NOT track return traffic—you must permit both directions or `forward to stateful` (`aws:forward_to_sfe`).'
        },
        {
          term: 'Stateful Rule Ordering: Action Order vs Strict Order',
          detail: 'Under default **Action Order**, AWS Network Firewall evaluates ALL `pass` rules across all stateful rule groups BEFORE any `drop`/`reject` rules—meaning a broad `pass` rule can accidentally bypass an explicit `drop` rule! Switching the Firewall Policy to **Strict Order** evaluates rules sequentially by integer priority (`1..65535`), matching traditional firewall top-down semantics.'
        },
        {
          term: 'Default Drop Established & TLS Inspection Caveats',
          detail: 'When using Suricata `Strict Order` + domain allowlists (`tls.sni` / `http.host`), setting stateful default action to `Drop all` drops the initial TCP SYN before SNI even exists! Use `Drop established` or `Application drop established (server-directed only)` so the TCP handshake completes, SNI/Host is inspected, and unauthorized domains drop cleanly. TLS Inspection (`TLSInspectionConfiguration`) decrypts outbound SNI/inbound ACM certs via AWS KMS, but breaks mTLS/cert-pinned binaries unless bypassed.'
        }
      ],
      architectureDetails: [
        'IGW Edge Route Table Pattern (Distributed Ingress/Egress): Associate a dedicated VPC Route Table directly to the Internet Gateway (`edge association`) containing `<public-subnet-cidr> -> fw-vpce-azX` for inbound traffic toward NAT GW / ALB, while the NAT/Public subnet route table routes `0.0.0.0/0 -> fw-vpce-azX`, and the Firewall Subnet route table routes `0.0.0.0/0 -> igw-...`.',
        'Why TLS Inspection Breaks Certificate-Pinned CLI/Agents: Enabling outbound SSL/TLS forward-proxy inspection substitutes an internal CA certificate from AWS Certificate Manager (`ACM Private CA`). Package managers (`pip`, `npm`, `apt`), AWS SDKs, Docker, and Java keystores fail TLS validation unless the Private CA root is distributed into OS/container trust stores OR those pinned FQDNs are placed in TLS `bypass`/`scope` rules.',
        'Preconditions Before Switching Stateful Rule Order or Enabling TLS Inspection: Note that a Firewall Policy cannot toggle between `Action Order` and `Strict Order` in-place—you must attach a NEW Firewall Policy configured with `STRICT_ORDER` and new `STRICT_ORDER` stateful rule groups; verify all spoke VPC/TGW attachments have `ApplianceModeSupport=enable` for centralized inspection; and confirm CloudWatch / S3 Alert + Flow logging is active BEFORE enabling `drop` actions.',
        'Operational Risk Warning: Selecting `Application drop established (bidirectional)` on protocols where the server sends an initial banner (SSH, SMTP, SQL) or before TCP window-update ACKs match an application-layer `pass` rule can unexpectedly terminate valid sessions; likewise, deploying `Drop all` in Strict Order without an explicit TCP-handshake pass drops 100% of domain-allowlist traffic.',
        'Deterministic Rollback Procedure: (1) Always stage new Suricata rule groups in `Alert established` / `Alert all` log-only mode first; (2) If production sessions fail after attaching a new Firewall Policy, execute `aws network-firewall associate-firewall-policy` to re-attach the prior baseline policy ARN (instant atomic cutover) or bypass the Firewall VPC Endpoint route table entry back to `natgw`/`tgw`.'
      ],
      cliConfigs: [
        {
          title: 'Create Strict-Order Stateful Suricata Rule Group & Firewall Policy',
          platform: 'AWS CLI v2 (AWS Network Firewall)',
          code: `# 1. Create Stateful Rule Group using STRICT_ORDER (Suricata domain & drop rules)
aws network-firewall create-rule-group \\
  --rule-group-name "CORP-STRICT-EGRESS-RULES" \\
  --type STATEFUL \\
  --capacity 200 \\
  --rule-group '{
    "StatefulRuleOptions": { "RuleOrder": "STRICT_ORDER" },
    "RulesSource": {
      "RulesString": "drop tcp any any -> any 22 (msg:\\"Block outbound SSH\\"; sid:1001; rev:1;)\\npass tls $HOME_NET any -> any 443 (tls.sni; content:\\"github.com\\"; endswith; sid:1002; rev:1;)"
    }
  }'

# 2. Create Firewall Policy enforcing STRICT_ORDER and Server-Directed Drop Established
aws network-firewall create-firewall-policy \\
  --firewall-policy-name "CORP-STRICT-POLICY-V2" \\
  --firewall-policy '{
    "StatelessDefaultActions": ["aws:forward_to_sfe"],
    "StatelessFragmentDefaultActions": ["aws:forward_to_sfe"],
    "StatefulEngineOptions": { "RuleOrder": "STRICT_ORDER" },
    "StatefulDefaultActions": ["aws:drop_established"],
    "StatefulRuleGroupReferences": [
      { "ResourceArn": "'"$RULE_GROUP_ARN"'", "Priority": 100 }
    ]
  }'`
        },
        {
          title: 'Verify Firewall Endpoint AZ Mapping, Policy Order & TLS Config (Read-Only)',
          platform: 'AWS CLI v2 (Read-Only ANFW Diagnostics)',
          code: `# 1. Inspect Firewall SyncState & per-AZ Firewall VPC Endpoint IDs (vpce-...)
aws network-firewall describe-firewall --firewall-name "$ANFW_NAME" \\
  --query "FirewallStatus.{Status:Status,SyncStates:SyncStates}"

# 2. Verify Stateful Rule Order (STRICT_ORDER vs DEFAULT_ACTION_ORDER) & TLS Inspection ARN
aws network-firewall describe-firewall-policy --firewall-policy-name "$POLICY_NAME" \\
  --query "FirewallPolicy.{Order:StatefulEngineOptions.RuleOrder,StatefulDefaults:StatefulDefaultActions,TLS:TLSInspectionConfigurationArn}"

# 3. Inspect active logging configuration (ALERT + FLOW logs)
aws network-firewall describe-logging-configuration --firewall-name "$ANFW_NAME"`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `describe-firewall` reports `Status: READY` with `SyncStates` in `IN_SYNC` across `us-east-1a` and `us-east-1b`, exposing distinct `EndpointId` values per AZ. `describe-firewall-policy` confirms `Order: STRICT_ORDER` and `StatelessDefaultActions: ["aws:forward_to_sfe"]`, allowing Suricata priority `100` to drop TCP/22 while passing TLS SNI `github.com` cleanly.',
      comparisonTable: {
        title: 'AWS Network Firewall Rule Evaluation & Topology Comparison',
        headers: ['Design Parameter', 'Behavior / Option A', 'Behavior / Option B', 'Architect Recommendation'],
        rows: [
          ['Stateful Ordering', 'Action Order (All `pass` before `drop`)', 'Strict Order (Priority 1..65535 top-down)', 'Always deploy `Strict Order` for predictable rule behavior'],
          ['Stateless Default', '`aws:pass` (Bypasses Suricata completely!)', '`aws:forward_to_sfe` (Sends to Stateful engine)', 'Use `aws:forward_to_sfe` unless explicit hardware-speed L4 bypass'],
          ['Strict Default Drop', '`aws:drop_all` (Breaks TCP SYN before SNI)', '`aws:drop_established` / app-drop server-directed', 'Use `drop_established` or `alert_established` during domain allowlisting'],
          ['Topology Pattern', 'Distributed (IGW Edge RT per VPC)', 'Centralized (TGW Inspection VPC + Appliance Mode)', 'Centralize for East-West/DX compliance; distribute for isolated public edges']
        ]
      },
      troubleshooting: [
        {
          symptom: 'An explicit Suricata `drop` rule for a blocked domain/port is ignored because another rule group contains a broader `pass` rule.',
          causes: [
            'The Firewall Policy uses `DEFAULT_ACTION_ORDER` (Action Order), where AWS Network Firewall evaluates EVERY `pass` rule across all rule groups before ANY `drop`/`reject` rule.',
            'Or a Stateless rule matched `aws:pass` early, bypassing the Stateful Suricata engine altogether.'
          ],
          resolution: [
            'Migrate to a new Firewall Policy built with `RuleOrder: STRICT_ORDER` and assign explicit integer priorities (`10`, `20`, `100`).',
            'Verify Stateless rules use `aws:forward_to_sfe` instead of `aws:pass` for inspected traffic.'
          ]
        },
        {
          symptom: 'Enabling `aws:drop_all` in Strict Order with an `http.host` / `tls.sni` allowlist breaks 100% of outbound HTTPS connections.',
          causes: [
            'TCP SYN and SYN-ACK contain zero HTTP Host or TLS SNI headers, so `aws:drop_all` drops the initial TCP SYN before the client ever transmits SNI.',
            'Or `Application drop established (bidirectional)` dropped server banner / window-update packets.'
          ],
          resolution: [
            'Switch Stateful Default Actions from `aws:drop_all` to `aws:drop_established` (or `aws:drop_strict` / server-directed application drop) so the 3-way TCP handshake completes for SNI inspection.',
            'Test with `aws:alert_established` logging first to validate exact Suricata flow matching.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can a broad `pass` rule in Rule Group B unexpectedly defeat a high-priority `drop` rule in Rule Group A inside AWS Network Firewall?',
          a: 'When a Firewall Policy uses AWS’s default **Action Order**, rule priority numbers are ignored across different actions: the firewall evaluates ALL `pass` rules first, followed by `drop`, `reject`, and `alert`. Switching to **Strict Order** forces deterministic top-down priority evaluation (`1` before `100`) regardless of action.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does enabling `aws:drop_all` as the Stateful Default Action break domain/SNI allowlisting (`tls.sni`) in Strict Order?',
          a: 'Domain filtering rules inspect L7 payloads (`TLS ClientHello` SNI or `HTTP Host`), which only arrive AFTER the 3-way TCP handshake completes. `aws:drop_all` drops the initial TCP SYN packet immediately because it carries no SNI yet. Using `aws:drop_established` permits the TCP handshake so the firewall can evaluate SNI and drop unapproved flows once established.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Strict-Order Suricata Policy & IGW/TGW Endpoint Route Verification',
        objectives: [
          'Compare Action Order vs Strict Order rule evaluation in a sandbox Firewall Policy.',
          'Validate Stateless `aws:forward_to_sfe` and `aws:drop_established` for TLS SNI allowlisting.'
        ],
        steps: [
          'Create a `STRICT_ORDER` Suricata stateful rule group allowing `tls.sni` `amazonaws.com` and dropping `tcp any any -> any 22`.',
          'Attach it to a test Firewall Policy with `aws:forward_to_sfe` and `aws:drop_established` and inspect `describe-firewall-policy`.',
          'Verify firewall subnet vs TGW/IGW edge route tables ensure bidirectional symmetry through the same-AZ `vpce-...` endpoint.'
        ]
      },
      references: [
        {
          label: 'AWS Network Firewall Architecture & Deployment Models',
          url: 'https://docs.aws.amazon.com/network-firewall/latest/developerguide/what-is-aws-network-firewall.html'
        },
        {
          label: 'AWS Network Firewall Suricata Rule Evaluation Order & Default Actions',
          url: 'https://docs.aws.amazon.com/network-firewall/latest/developerguide/suricata-rule-evaluation-order.html'
        },
        {
          label: 'AWS Network Firewall TLS Inspection Configurations',
          url: 'https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection-configurations.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 6. cloud-aws-cloudwan-corenetwork
  // ---------------------------------------------------------------------------
  addTopic(
    cloud,
    cloudArchCat,
    subAwsHybridWan,
    {
      id: 'cloud-aws-cloudwan-corenetwork',
      title: 'AWS Cloud WAN Segments, Network Function Groups & Dynamic Policy Automation vs TGW Mesh',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Replace manual multi-region Transit Gateway inter-region peering meshes with declarative JSON Cloud WAN Core Network policies, tag-driven Segments, and Network Function Groups.',
      tags: ['AWS', 'Cloud WAN', 'Core Network', 'Segments', 'Network Function Groups', 'NFG', 'Multi-Region'],
      overview: 'Managing 5+ AWS regions with Transit Gateway requires maintaining an `N*(N-1)/2` inter-region peering mesh and manually creating static routes across every regional TGW route table. **AWS Cloud WAN** collapses that operational burden into a single global **Core Network** governed by a versioned, declarative JSON **Core Network Policy**: attachments bind automatically via resource tags (`Segment=Prod`), isolated **Segments** replace per-region route tables, and **Network Function Groups (NFGs)** inject regional inspection firewalls (`send-via`) cleanly without manual static routing.',
      keyConcepts: [
        {
          term: 'Global Network, Core Network Edge (CNE) & Policy Versioning',
          detail: 'Cloud WAN provisions managed **Core Network Edges (CNEs)** in selected AWS regions interconnected over the AWS global backbone (`ASN` range per policy). Every policy edit generates an immutable Policy Version (`LIVE` vs `LATEST`) that you validate and preview (`ChangeSet`) before executing globally.'
        },
        {
          term: 'Tag-Driven Segments & Attachment Policies',
          detail: 'Instead of manually calling `associate-transit-gateway-route-table` per VPC, Cloud WAN Attachment Policies evaluate attachment tags (e.g., `env=prod` -> `prod` segment, `env=dev` -> `dev` segment) and automatically wire dynamic BGP/segment routing across all regions.'
        },
        {
          term: 'Network Function Groups (NFGs) & `send-via` Service Insertion',
          detail: 'NFGs group regional Inspection VPC attachments (containing GWLB + NGFWs or AWS Network Firewall) into a single logical service-insertion construct (`Inspection-NFG`). Segment Actions (`send-via` for East-West or `send-to` for Internet egress) steer traffic automatically to the nearest healthy regional NFG inspection VPC with built-in Appliance Mode symmetry.'
        },
        {
          term: 'Cloud WAN vs Multi-Region Transit Gateway Mesh',
          detail: 'Use **TGW** for single-region deployments or granular per-AZ/per-prefix static blackhole designs where third-party TGW Connect/SD-WAN integrations are already anchored. Choose **Cloud WAN** for 2+ regions needing automated dynamic inter-region routing, tag-based segmentation, and declarative CI/CD policy rollback.'
        }
      ],
      architectureDetails: [
        'Dynamic Inter-Region Routing Without Peering Static Routes: In a TGW peering mesh, adding a new VPC in `eu-west-1` requires updating static routes in `us-east-1`, `us-west-2`, and `ap-southeast-1` TGWs. Cloud WAN automatically exchanges segment prefixes dynamically across all Core Network Edges over MP-BGP—cutting multi-region onboarding to a single VPC attachment tag.',
        'TGW Route Table Peering Integration (Migration Path): Brownfield enterprises do not rip-and-replace TGWs overnight. Cloud WAN supports **Transit Gateway Peering** (`create-transit-gateway-peering`), mapping legacy TGW Route Tables (`TransitGatewayRouteTableAttachment`) into Cloud WAN Segments during phased regional cutovers.',
        'Preconditions Before Executing a Cloud WAN Core Network Policy: Verify non-overlapping Core Network ASN ranges (`inside-cidr-blocks` e.g., `169.254.x.x` or RFC 6598 for Connect attachments, and distinct `asn-ranges` across edge locations); confirm `require-attachment-acceptance` is enabled on `Prod` segments so untrusted tags cannot self-join production; and inspect the Cloud WAN `ChangeSet` diff before `execute-core-network-change-set`.',
        'Operational Risk Warning: Editing `segment-actions` (`share` or `send-via` NFG) in a live Core Network Policy applies globally across every region in that segment simultaneously; removing an edge location from `edge-locations` tears down every attachment in that region.',
        'Deterministic Rollback Procedure: (1) Because Cloud WAN stores immutable numbered Policy Versions (`version-id`), if a new policy execution misroutes traffic or breaks NFG inspection, immediately restore the prior known-good version (`restore-core-network-policy-version`) and execute its change set (`execute-core-network-change-set`) without re-authoring JSON manually.'
      ],
      cliConfigs: [
        {
          title: 'Declarative AWS Cloud WAN Core Network Policy (Segments + NFG Service Insertion)',
          platform: 'JSON Policy (AWS Network Manager / Cloud WAN)',
          code: `{
  "version": "2021.12",
  "core-network-configuration": {
    "vpn-ecmp-support": true,
    "asn-ranges": ["64520-64530"],
    "edge-locations": [
      { "location": "us-east-1", "asn": 64520 },
      { "location": "eu-central-1", "asn": 64521 }
    ]
  },
  "segments": [
    { "name": "prod", "require-attachment-acceptance": true, "isolate-attachments": false },
    { "name": "shared", "require-attachment-acceptance": true, "isolate-attachments": false }
  ],
  "network-function-groups": [
    { "name": "InspectionNFG", "require-attachment-acceptance": true }
  ],
  "segment-actions": [
    { "action": "share", "mode": "attachment-route", "segment": "prod", "share-with": ["shared"] },
    {
      "action": "send-via",
      "segment": "prod",
      "mode": "single-hop",
      "when-sent-to": { "segments": ["shared"] },
      "via": { "network-function-groups": ["InspectionNFG"] }
    }
  ],
  "attachment-policies": [
    { "rule-number": 100, "conditions": [{ "type": "tag-value", "operator": "equals", "key": "Segment", "value": "prod" }], "action": { "association-method": "constant", "segment": "prod" } }
  ]
}`
        },
        {
          title: 'Inspect Cloud WAN Core Network Policy Versions, Change Sets & Segment Routes',
          platform: 'AWS CLI v2 (Network Manager / Cloud WAN)',
          code: `# 1. List policy versions (identify LIVE vs LATEST) & preview ChangeSet before execution
aws networkmanager list-core-network-policy-versions --core-network-id "$CORE_NET_ID"
aws networkmanager get-core-network-change-set --core-network-id "$CORE_NET_ID" --policy-version-id "$VER_ID"

# 2. Rollback to previous known-good policy version if ChangeSet causes regression
aws networkmanager restore-core-network-policy-version --core-network-id "$CORE_NET_ID" --policy-version-id "$PREV_LIVE_VER"

# 3. Query global segment routes & attachment states
aws networkmanager get-network-routes --global-network-id "$GLOBAL_NET_ID" \\
  --route-table-identifier '{"CoreNetworkSegmentEdge":{"CoreNetworkId":"'"$CORE_NET_ID"'","SegmentName":"prod","EdgeLocation":"us-east-1"}}'`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `list-core-network-policy-versions` shows version `4` (`LIVE`) cleanly inserting `InspectionNFG` on `prod -> shared` flows (`send-via` mode `single-hop`). `get-network-routes` for `prod` in `us-east-1` dynamically lists local `us-east-1` and remote `eu-central-1` VPC attachments over the AWS global backbone without manual static inter-region peering routes.',
      comparisonTable: {
        title: 'AWS Cloud WAN vs Multi-Region Transit Gateway Mesh',
        headers: ['Dimension', 'Multi-Region TGW Mesh', 'AWS Cloud WAN Core Network', 'Winner / Decision Trigger'],
        rows: [
          ['Inter-Region Routing', 'Static peering routes across every TGW RT', 'Dynamic automatic routing across CNEs', 'Cloud WAN for >=2 regions'],
          ['Policy Governance', 'Imperative per-region CLI / Terraform state', 'Single versioned JSON policy + ChangeSet + 1-click rollback', 'Cloud WAN for audit & GitOps'],
          ['Firewall Insertion', 'Manual Appliance Mode + per-RT static routes', 'Network Function Groups (`send-via` / `send-to`)', 'Cloud WAN simplifies regional inspection'],
          ['Single-Region Scale', 'Lower baseline hourly cost if 1 region only', 'Higher fixed CNE hourly cost per edge location', 'TGW if staying strictly in 1 region']
        ]
      },
      troubleshooting: [
        {
          symptom: 'A newly attached VPC tagged `Segment=prod` shows `PENDING_ATTACHMENT_ACCEPTANCE` and receives zero segment routes.',
          causes: [
            'The `prod` segment has `"require-attachment-acceptance": true`, waiting for the Network Operations team to approve it.',
            'Or the VPC tag key/value mismatched the `attachment-policies` rule case sensitivity (`segment=prod` vs `Segment=prod`).'
          ],
          resolution: [
            'Run `aws networkmanager list-attachments --core-network-id "$CORE_NET_ID"` to inspect `State` and matched segment.',
            'Accept via `aws networkmanager accept-attachment --attachment-id "$ATT_ID"` after verifying non-overlapping CIDRs.'
          ]
        },
        {
          symptom: 'Cross-region `prod -> shared` traffic drops when `InspectionNFG` only exists in `us-east-1` and not `eu-central-1`.',
          causes: [
            'In `send-via` mode (`single-hop` or `dual-hop`), if an edge location lacks an NFG attachment, traffic must either fall back to another edge or drop depending on `edge-location` overrides.',
            'Inspection VPC inside the NFG lacks `appliance-mode-support` or proper `0.0.0.0/0 -> gwlbe` return route.'
          ],
          resolution: [
            'Deploy an Inspection VPC in every active CNE region inside `InspectionNFG` (or configure `with-edge-override` to steer toward the designated inspection region).',
            'Verify Inspection VPC attachment `ApplianceModeSupport` and GWLB/ANFW health.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How do Cloud WAN Network Function Groups (NFGs) differ from standard TGW Inspection VPC route tables?',
          a: 'With TGW, inserting regional firewalls across three regions requires hand-coding static `0.0.0.0/0` and RFC 1918 routes in multiple TGW route tables per region. Cloud WAN NFGs abstract regional inspection VPCs into one group (`InspectionNFG`), and a declarative `send-via` Segment Action automatically steers traffic through the local/nearest healthy inspection VPC—with deterministic single-hop or dual-hop symmetry.',
          difficulty: 'Principal'
        },
        {
          q: 'Why should production Cloud WAN segments always set `"require-attachment-acceptance": true` even when using automated tag-based attachment policies?',
          a: 'If `require-attachment-acceptance` is false, any spoke account administrator who tags a rogue or overlapping-CIDR VPC with `Segment=prod` immediately joins the production core network and can disrupt routing. Keeping acceptance true enforces a mandatory approval gate before routes enter the segment.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate a Two-Segment Cloud WAN Policy & ChangeSet Rollback Flow',
        objectives: [
          'Author a declarative Cloud WAN JSON policy with `prod`/`shared` segments and `InspectionNFG`.',
          'Simulate `get-core-network-change-set` validation and version rollback.'
        ],
        steps: [
          'Draft a Cloud WAN JSON policy covering `us-east-1` (`ASN 64520`) and `eu-central-1` (`ASN 64521`) with tag-based attachment rules.',
          'Validate the JSON policy against AWS Network Manager (`put-core-network-policy` in a sandbox) without cutting over production traffic.',
          'Inspect `get-core-network-change-set` and document the single-command `restore-core-network-policy-version` rollback step.'
        ]
      },
      references: [
        {
          label: 'AWS Cloud WAN Core Networks & Concepts',
          url: 'https://docs.aws.amazon.com/network-manager/latest/cloudwan/what-is-cloudwan.html'
        },
        {
          label: 'AWS Cloud WAN Network Function Groups & Segment Policies',
          url: 'https://docs.aws.amazon.com/network-manager/latest/cloudwan/cloudwan-policies-network-function-groups.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 7. cloud-azure-vnet-udr-effective
  // ---------------------------------------------------------------------------
  addTopic(
    cloud,
    cloudArchCat,
    subAzureCore,
    {
      id: 'cloud-azure-vnet-udr-effective',
      title: 'Azure VNet System Routes vs UDR Precedence, Service Endpoints vs Private Link & Effective Routes Triage',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Resolve Azure routing surprises by auditing NIC Effective Routes, understanding System vs BGP vs UDR tie-breakers, and avoiding Service Endpoint asymmetric routing pitfalls.',
      tags: ['Azure', 'VNet', 'UDR', 'Effective Routes', 'Service Endpoints', 'Private Endpoint', 'BGP'],
      overview: 'Azure VNet routing surprises engineers arriving from on-premises networks because Azure silently injects **Default System Routes** (`VNetLocal`, `VNetPeering`, `Internet`), **Optional System Routes** (from BGP/ExpressRoute/VPN Gateways and Service Endpoints), and **User-Defined Routes (UDRs)** directly into every VM NIC’s data plane. Mastering `show-effective-route-table` tie-breaking—Longest Prefix Match, then Source (`User > BGP > System`), then **Service Endpoints vs Private Endpoints**—is essential for zero-downtime Azure networking.',
      keyConcepts: [
        {
          term: 'Azure Route Selection Precedence (LPM -> UDR > BGP > System)',
          detail: 'Azure ALWAYS selects the **Longest Prefix Match (LPM)** first across all routes on a NIC. Only when two routes have the IDENTICAL prefix length does Azure apply source priority: **User-Defined Route (UDR)** beats **BGP**, which beats **System Default** (`VNetPeering` / `Internet`).'
        },
        {
          term: 'Default System `0.0.0.0/0 -> Internet` & Forced Tunneling Override',
          detail: 'Every Azure subnet defaults to `0.0.0.0/0 -> Internet` unless a UDR or BGP default overrides it. Caution: applying a UDR `0.0.0.0/0 -> VirtualAppliance` (`10.0.1.4`) forces outbound internet through your firewall, BUT a `/16` VNet peering System Route (`10.2.0.0/16 -> VNetPeering`) STILL beats your `/0` UDR (`LPM` wins!)—allowing direct East-West bypass unless you add a `/16` UDR too.'
        },
        {
          term: 'Service Endpoints vs Private Link (Private Endpoint)',
          detail: '**Service Endpoints** keep traffic on the Microsoft backbone toward a public PaaS IP by injecting `/32` or service-tag System Routes (`VirtualNetworkServiceEndpoint`) into the subnet—breaking forced tunneling/NVA inspection because `/32` service routes beat `0.0.0.0/0` UDRs! **Private Endpoints** drop a private RFC 1918 NIC inside your VNet (`10.x.x.x`), inspectable via UDR `/32` or peering and reachable over ExpressRoute/VPN.'
        },
        {
          term: 'NIC Effective Routes & Next Hop Types (`VirtualAppliance`, `None`)',
          detail: '`az network nic show-effective-route-table` reveals the exact merged RIB enforced on the hypervisor vSwitch for a VM NIC—including `Invalid` routes, `None` (blackhole drops), and `User` routes overriding `VnetLocal` or `VnetPeering`.'
        }
      ],
      architectureDetails: [
        'Why a UDR Can Override `VnetLocal` (Intra-Subnet Isolation Warning): You can attach a UDR matching the subnet’s OWN CIDR (`10.1.1.0/24 -> VirtualAppliance 10.0.1.4`) to inspect VM-to-VM intra-subnet flows—WAIT: if you apply that UDR to the NVA’s own subnet, it loops! Always isolate NVAs in dedicated subnets without intra-subnet UDRs.',
        'The `/32` Next-Hop & IP Forwarding Requirement: Whenever a UDR sets `--next-hop-type VirtualAppliance`, Azure drops packets at the destination NVA NIC unless BOTH (1) `Enable IP Forwarding` is enabled on the Azure NVA NIC object AND (2) OS-level IP forwarding (`net.ipv4.ip_forward=1`) is active inside the firewall VM.',
        'Preconditions Before Modifying Subnet Route Tables: Export current NIC effective routes (`az network nic show-effective-route-table`), verify `GatewaySubnet` NEVER receives a `0.0.0.0/0 -> VirtualAppliance` or `None` UDR (which kills ExpressRoute/VPN Gateway control planes), and confirm `EnableIPForwarding=true` on target NVA NICs.',
        'Operational Risk Warning: Attaching a Route Table with `DisableBgpRoutePropagation=true` to an application subnet removes ALL ExpressRoute/VPN BGP routes simultaneously—causing immediate on-premises outage unless explicit aggregate UDRs (`10.0.0.0/8 -> NVA`) replace them; conversely, enabling a Storage Service Endpoint silently bypasses NVA firewall inspection for Azure Storage.',
        'Deterministic Rollback Procedure: (1) Before altering UDRs, snapshot the route table (`az network route-table show`) and subnet association; (2) If connectivity breaks after attaching/editing a UDR, disassociate the Route Table from the subnet (`az network vnet subnet update --remove routeTable`) or delete the conflicting route (`az network route-table route delete`), then re-verify `show-effective-route-table`.'
      ],
      cliConfigs: [
        {
          title: 'Create Symmetric East-West & Egress UDRs + Verify NVA IP Forwarding',
          platform: 'Azure CLI 2.x (VNet Route Tables & NICs)',
          code: `# 1. Create Route Table for Spoke-A forcing BOTH Egress (0/0) AND Spoke-B (/16) via Hub NVA ILB
az network route-table create -g "$RG_NET" -n "RT-SPOKE-A" --disable-bgp-route-propagation true
az network route-table route create -g "$RG_NET" --route-table-name "RT-SPOKE-A" \\
  -n "Egress-via-NVA" --address-prefix "0.0.0.0/0" \\
  --next-hop-type VirtualAppliance --next-hop-ip-address "10.0.1.10"
az network route-table route create -g "$RG_NET" --route-table-name "RT-SPOKE-A" \\
  -n "Inspect-SpokeB" --address-prefix "10.2.0.0/16" \\
  --next-hop-type VirtualAppliance --next-hop-ip-address "10.0.1.10"

# 2. Ensure NVA NIC has Azure IP Forwarding enabled
az network nic update -g "$RG_HUB" -n "NVA-FW1-TRUST-NIC" --ip-forwarding true`
        },
        {
          title: 'Triage Effective Routes, NSG Rules & Next Hop on Live NIC (Read-Only)',
          platform: 'Azure CLI 2.x & Network Watcher (Read-Only)',
          code: `# 1. Inspect exact Effective Routes evaluated at VM NIC (shows User vs Default vs BGP & State)
az network nic show-effective-route-table -g "$RG_APP" -n "$VM_NIC_NAME" -o table

# 2. Inspect Effective Security Rules (Subnet NSG + NIC NSG combined)
az network nic list-effective-nsg -g "$RG_APP" -n "$VM_NIC_NAME" -o table

# 3. Run Azure Network Watcher Next-Hop test for specific destination IP
az network watcher show-next-hop -g "$RG_APP" --vm "$VM_NAME" \\
  --source-ip "10.1.1.5" --dest-ip "10.2.1.10" -o table`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show-effective-route-table` on `$VM_NIC_NAME` lists `State: Active, Source: User, AddressPrefix: 10.2.0.0/16, NextHop: VirtualAppliance (10.0.1.10)` overriding `Source: Default, NextHop: VNetPeering` of the exact same `/16` prefix. `show-next-hop` confirms `VirtualAppliance 10.0.1.10` rather than `VNetPeering`, proving East-West traffic hits the Hub NVA instead of bypassing.',
      comparisonTable: {
        title: 'Azure PaaS Connectivity & Route Precedence Matrix',
        headers: ['Pattern / Route Source', 'Effective Prefix Injected', 'Traverses Hub NVA via 0.0.0.0/0 UDR?', 'Reachable from On-Premises?'],
        rows: [
          ['User-Defined Route (UDR)', 'Any (`/0` to `/32`)', 'Wins over System/BGP at equal prefix', 'Yes (if steered toward NVA/Gateway)'],
          ['VNet Peering System Route', 'Peer VNet CIDR (`/16` etc.)', 'Bypasses `/0` UDR! Requires `/16` UDR override', 'No (unless Gateway Transit + NVA/ARS)'],
          ['Service Endpoint (`Storage`/`SQL`)', 'Public PaaS `/32` & service prefixes', 'NO — `/32` beats `/0` UDR directly to MS backbone', 'No (VNet-local subnet feature only)'],
          ['Private Endpoint (`Private Link`)', 'Single Private IP (`/32` in VNet)', 'Yes (via `/32` or subnet UDR; inspectable)', 'Yes (over ExpressRoute / VPN / Private DNS)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Spoke-A (`10.1.0.0/16`) has a `0.0.0.0/0 -> VirtualAppliance (10.0.1.10)` UDR, yet traffic to Spoke-B (`10.2.0.0/16`) completely bypasses the Hub firewall.',
          causes: [
            'Spoke-A and Spoke-B are peered directly or through a system `VNetPeering` route for `10.2.0.0/16`, which beats `0.0.0.0/0` by Longest Prefix Match (`/16 > /0`).',
            'Or Spoke-B lacks the reciprocal `10.1.0.0/16 -> VirtualAppliance` UDR, creating asymmetric bypass on return.'
          ],
          resolution: [
            'Run `az network nic show-effective-route-table` on both Spoke-A and Spoke-B NICs.',
            'Add explicit `10.2.0.0/16 -> VirtualAppliance` on Spoke-A and `10.1.0.0/16 -> VirtualAppliance` on Spoke-B (matching exact peering prefix lengths).'
          ]
        },
        {
          symptom: 'Turning on Azure Storage Service Endpoint on a forced-tunneled subnet stops firewall visibility to Blob Storage despite `0.0.0.0/0 -> VirtualAppliance`.',
          causes: [
            'Enabling a Service Endpoint injects `VirtualNetworkServiceEndpoint` routes for Azure Storage public `/24`–`/32` ranges, overriding `0.0.0.0/0` UDR via Longest Prefix Match.',
            'Storage firewall may simultaneously reject the subnet if not explicitly permitted.'
          ],
          resolution: [
            'Replace Service Endpoints with **Private Endpoints** inside an inspectable subnet (`EnablePrivateEndpointNetworkPolicies=Enabled` if applying UDR/NSG to Private Endpoints).',
            'Verify effective routes to confirm `/32` Private Endpoint path steers cleanly through the Hub NVA.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does a `0.0.0.0/0 -> VirtualAppliance` UDR fail to force traffic through your Hub firewall for peered VNets and Service Endpoints?',
          a: 'Azure always evaluates **Longest Prefix Match (LPM)** before comparing route source (`User > BGP > System`). Direct VNet peering injects `/16` System Routes and Service Endpoints inject public PaaS `/24`–`/32` System Routes—both of which are more specific than `0.0.0.0/0`, bypassing the NVA entirely unless matched by an equally specific UDR or replaced with Private Endpoints.',
          difficulty: 'Principal'
        },
        {
          q: 'What happens if you set `DisableBgpRoutePropagation=true` on a spoke VNet subnet connected to ExpressRoute without adding replacement UDRs?',
          a: 'Azure stops injecting ExpressRoute/VPN BGP routes into the effective route table of every NIC in that subnet. Unless a `10.0.0.0/8` or `0.0.0.0/0 -> VirtualAppliance` UDR exists, on-premises traffic either drops or exits toward the default `Internet` system route.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Compare Effective Routes Before and After Explicit Peer UDR & Service Endpoint',
        objectives: [
          'Inspect `show-effective-route-table` tie-breaking across System, BGP, and UDR sources.',
          'Prove how Service Endpoints override `0.0.0.0/0` UDRs compared to Private Endpoints.'
        ],
        steps: [
          'In a sandbox Hub-and-Spoke topology, query `az network nic show-effective-route-table` on a Spoke VM before applying any UDR.',
          'Attach `0.0.0.0/0 -> VirtualAppliance` and observe that `VNetPeering` `/16` still wins for peered spokes in `az network watcher show-next-hop`.',
          'Add the matching `/16` UDR on both spokes and verify `NextHopType` flips from `VNetPeering` to `VirtualAppliance`.'
        ]
      },
      references: [
        {
          label: 'Azure Virtual Network Traffic Routing (System Routes & UDRs)',
          url: 'https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview'
        },
        {
          label: 'Diagnose a Virtual Machine Network Routing Problem (Effective Routes)',
          url: 'https://learn.microsoft.com/en-us/azure/virtual-network/diagnose-network-routing-problem'
        },
        {
          label: 'Azure Virtual Network Service Endpoints Overview',
          url: 'https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-service-endpoints-overview'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 8. cloud-azure-nva-ilb-ha
  // ---------------------------------------------------------------------------
  addTopic(
    cloud,
    cloudArchCat,
    subAzureCore,
    {
      id: 'cloud-azure-nva-ilb-ha',
      title: 'Azure HA NVAs Behind Internal Standard Load Balancer, Floating IP DSR & SLB Health Probe Traps',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Deploy stateful active/active NGFW NVAs behind an Azure Internal Standard Load Balancer with HA Ports (`0`), Floating IP (DSR), `168.63.129.16` probe hygiene, and asymmetric-flow prevention.',
      tags: ['Azure', 'NVA', 'Standard Load Balancer', 'HA Ports', 'Floating IP', 'DSR', '168.63.129.16'],
      overview: 'Unlike AWS GWLB (which wraps packets in Geneve), classic Azure NVA high-availability clusters sit behind an **Azure Internal Standard Load Balancer (ILB)** using **HA Ports (`protocol=All`, `port=0`)** and **Floating IP (Direct Server Return)**. Because Standard ILB performs stateless 5-tuple hashing WITHOUT modifying source/destination IPs when Floating IP is enabled, subtle traps—blocking `168.63.129.16` health probes, misconfiguring dual-ILB SNAT symmetry, or missing Azure Zone-Redundant Standard SKUs—regularly blackhole entire hub networks.',
      keyConcepts: [
        {
          term: 'Standard Internal LB HA Ports (`All / Port 0`) & Floating IP (DSR)',
          detail: 'Enabling **HA Ports** creates a single load-balancing rule forwarding ALL TCP and UDP flows across all ports directly to backend NVA NICs. Enabling **Floating IP** tells the ILB NOT to rewrite the destination IP to the backend NVA’s IP—Wait: for a pass-through firewall forwarding to a spoke (`10.2.1.5`) via UDR (`NextHop: ILB Frontend 10.0.1.10`), the packet arrives at the NVA with its original destination (`10.2.1.5`) intact!'
        },
        {
          term: 'Azure WireServer Probe Source (`168.63.129.16`)',
          detail: 'Every Azure Standard Load Balancer health probe originates from Microsoft’s virtual platform IP **`168.63.129.16`**. If an NVA OS firewall, Palo Alto/FortiGate management interface ACL, or UDR redirects/drops `168.63.129.16` (for example, failing to route `168.63.129.16` return traffic out the probed NIC!), all backends fail health checks and traffic drops to zero.'
        },
        {
          term: 'Active/Active Dual-NVA Session Asymmetry & SNAT vs Single-NIC vs Dual-NIC',
          detail: 'If an NVA uses separate Untrust (`10.0.0.x`) and Trust (`10.0.1.x`) NICs behind separate External and Internal Standard LBs, forward traffic (`Web -> Untrust LB -> NVA1`) and return traffic (`App -> Trust ILB -> NVA2`) can hash to DIFFERENT NVAs! Prevent asymmetry via: (1) Single-LB Sandwich / Gateway LB (Azure GWLB), (2) SNAT on the Trust/Untrust egress leg, or (3) active/passive cluster sync.'
        },
        {
          term: 'Azure Gateway Load Balancer (GWLB) vs Internal Standard LB',
          detail: 'For pure third-party inspection without SNAT, **Azure Gateway Load Balancer (VXLAN UDP/10800 & 10801)** chains transparently onto a public Standard LB / VM NIC preserving client IPs symmetrically. Standard ILB remains dominant for internal East-West Hub UDRs (`NextHop: VirtualAppliance -> ILB VIP`).'
        }
      ],
      architectureDetails: [
        'Why Single-NIC or Single-ILB Trust Design Beats Dual-ILB for East-West: With two separate LBs (one on Untrust, one on Trust), independent 5-tuple hashing cannot guarantee NVA1 gets both directions of an East-West or Hybrid session without SNAT. Routing East-West and Hybrid traffic via a single Trust ILB VIP (`10.0.1.10`) guarantees symmetric hashing to the exact same NVA instance for both forward and return directions—provided the NVA forwards traffic back out the same NIC (`hairpin` / `one-arm` or same 5-tuple) or uses SNAT across zones.',
        'Standard LB `168.63.129.16` Probe & NSG Mandatory Rules: Standard Load Balancers are **secure by default**: every NVA backend subnet NSG MUST explicitly permit inbound from `AzureLoadBalancer` service tag (`168.63.129.16`), AND if the NVA has a `0.0.0.0/0` default route pointing out a *different* NIC (Untrust), you MUST add an OS static route (`168.63.129.16/32`) back out the probed Trust NIC so probe ACKs do not fail asymmetric RPF checks!',
        'Preconditions Before Deploying or Failing Over HA NVAs Behind Standard ILB: Confirm Standard SKU (Basic LB is retired/non-zonal), enable `Zone-Redundant` frontend IP (`zones 1 2 3`), set `EnableIPForwarding=true` on every NVA dataplane NIC, and verify probe listener port (e.g., TCP/8080 or HTTPS/443 on NVA dataplane) responds only when NVA dataplane + policy engine are fully initialized (not while booting!).',
        'Operational Risk Warning: Using a management SSH/HTTPS port (TCP/22 or TCP/443 on mgmt) as the ILB health probe causes the ILB to send production packets to a newly rebooted firewall whose management plane came up 90 seconds BEFORE its dataplane forwarding rules finished loading—blackholing 50% of hub traffic during upgrades.',
        'Deterministic Rollback Procedure: (1) To drain one NVA safely without dropping active flows, stop its ILB probe responder (or configure NVA maintenance mode) so `DipDown` removes it cleanly after `unhealthyThreshold * interval` while the peer carries load; (2) If an ILB rule/probe edit breaks forwarding, revert the Standard LB backend pool / probe definition via Bicep/CLI (`az network lb probe update`) or point the Spoke UDR `VirtualAppliance` IP temporarily to the healthy single primary NVA private IP (`10.0.1.4`) while diagnosing ILB probe metrics.'
      ],
      cliConfigs: [
        {
          title: 'Deploy Zone-Redundant Internal Standard LB with HA Ports, Floating IP & Dedicated Probe',
          platform: 'Azure CLI 2.x (Standard ILB for HA NVAs)',
          code: `# 1. Create Zone-Redundant Internal Standard Load Balancer
az network lb create -g "$RG_HUB" -n "ILB-HUB-NVA" --sku Standard \\
  --vnet-name "VNET-HUB" --subnet "snet-nva-trust" --private-ip-address "10.0.1.10" \\
  --frontend-ip-name "FE-NVA-TRUST" --backend-pool-name "BE-NVA-POOL"

# 2. Create dedicated dataplane health probe (NEVER probe SSH/22 or blind mgmt port)
az network lb probe create -g "$RG_HUB" --lb-name "ILB-HUB-NVA" \\
  -n "PROBE-DATAPLANE-8080" --protocol Tcp --port 8080 --interval 5 --threshold 2

# 3. Create HA Ports rule (Port 0, Protocol All, Floating IP enabled for transparent forwarding)
az network lb rule create -g "$RG_HUB" --lb-name "ILB-HUB-NVA" \\
  -n "RULE-HA-PORTS-ALL" --protocol All --frontend-port 0 --backend-port 0 \\
  --frontend-ip-name "FE-NVA-TRUST" --backend-pool-name "BE-NVA-POOL" \\
  --probe-name "PROBE-DATAPLANE-8080" --floating-ip true --idle-timeout 15`
        },
        {
          title: 'Diagnose Standard LB Health Probe Status (`DipAvailability`) & NIC Forwarding (Read-Only)',
          platform: 'Azure CLI 2.x & Azure Monitor Metrics',
          code: `# 1. Check backend pool members and HA Ports / Floating IP rule config
az network lb show -g "$RG_HUB" -n "ILB-HUB-NVA" \\
  --query "{FE:frontendIPConfigurations[].privateIPAddress,Probes:probes,Rules:loadBalancingRules[].{Name:name,Proto:protocol,Port:frontendPort,FloatingIP:enableFloatingIP}}"

# 2. Query Standard LB Health Probe Status (DipAvailability %: 100=Healthy, 0=Down)
az monitor metrics list --resource "$ILB_RESOURCE_ID" \\
  --metric "DipAvailability" --aggregation Average --interval PT1M -o table

# 3. Verify NVA VM NICs have IP Forwarding enabled and NSG permits AzureLoadBalancer (168.63.129.16)
az network nic list -g "$RG_HUB" --query "[?contains(name,'NVA')].{Name:name,IPFwd:enableIPForwarding,IP:ipConfigurations[0].privateIPAddress}" -o table`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `az network lb show` reports `Proto: All, Port: 0, FloatingIP: true` pointing to frontend `10.0.1.10`. `az monitor metrics list --metric DipAvailability` shows `100.0` average across both NVA instances, while `ipConfigurations` confirms `enableIPForwarding: true` on NVA Trust/Untrust NICs.',
      comparisonTable: {
        title: 'Azure NVA High Availability Patterns Comparison',
        headers: ['Pattern', 'Symmetry Mechanism', 'Preserves Client Source IP?', 'Failure / Caveat'],
        rows: [
          ['Single Trust ILB (HA Ports + Floating IP)', '5-tuple hash on single ILB VIP (`10.0.1.10`)', 'Yes (for Trust-side East-West)', 'Dual-NIC North-South still needs SNAT on Untrust'],
          ['Dual ILB + SNAT on Egress NIC', 'SNAT pins return flow to originating NVA IP', 'No (App sees NVA Trust IP)', 'Hides client IP in App logs; needs `X-Forwarded-For`'],
          ['Azure Gateway Load Balancer (GWLB)', 'VXLAN (UDP/10800-10801) chain on Public LB', 'Yes (Transparent bump-in-the-wire)', 'For Public LB/VM external ingress; not for TGW/Spoke UDRs'],
          ['Active/Passive API Failover (SDN)', 'NVA API moves UDR next-hop IP on failure', 'Yes (Single active NVA)', 'Slow failover (30–90s API call) vs <10s Standard ILB']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Both NVAs are running and SSH works, yet `DipAvailability` is `0%` and zero spoke traffic passes through `10.0.1.10`.',
          causes: [
            'The NVA subnet NSG or guest OS firewall drops inbound TCP probes from Azure’s WireServer IP `168.63.129.16`.',
            'On a multi-NIC NVA whose default route (`0.0.0.0/0`) points out Untrust (`eth0`), probe replies arriving on Trust (`eth1`) leave via `eth0` and get dropped by Azure RPF.'
          ],
          resolution: [
            'Ensure NSG permits `AzureLoadBalancer` service tag inbound to the probe port on the NVA subnet.',
            'Add a static host route inside the NVA OS for `168.63.129.16/32` pointing to the local Trust subnet gateway (`eth1` `.1` router).'
          ]
        },
        {
          symptom: '50% of outbound/East-West TCP connections time out right after SYN-ACK when scaling from 1 NVA to 2 NVAs behind separate Trust and Untrust ILBs.',
          causes: [
            'Untrust LB hashed outbound SYN to NVA1, while Trust ILB hashed return SYN-ACK (or inbound) to NVA2—NVA2 drops the unknown asymmetric flow.',
            '`enableIPForwarding` was forgotten on NVA2’s newly provisioned Azure NIC.'
          ],
          resolution: [
            'Verify `enableIPForwarding=true` on NVA2 NICs first.',
            'Enable SNAT on the NVA egress interface or consolidate East-West & Hybrid routing behind a single one-arm/Trust ILB VIP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must a dual-NIC Azure firewall NVA behind an Internal Standard Load Balancer have an explicit OS route for `168.63.129.16/32` out its Trust interface?',
          a: 'Azure Standard LB health probes originate from `168.63.129.16` on every probed NIC. If the NVA’s default `0.0.0.0/0` route points out its Untrust NIC (`eth0`), the probe reply for the Trust ILB (`eth1`) exits `eth0` asymmetrically—failing Azure platform validation and marking the Trust backend `DipAvailability = 0%`. Adding `168.63.129.16/32` toward the Trust gateway (`eth1`) keeps probe replies symmetric.',
          difficulty: 'Principal'
        },
        {
          q: 'Why is configuring the Standard ILB health probe on TCP/22 (SSH) dangerous during NVA firewall upgrades?',
          a: 'Linux/NGFW management daemons (`sshd`) often start 60–120 seconds before the dataplane forwarding engine finishes compiling security policies and BGP routes. If the ILB probes TCP/22, it prematurely marks the booting NVA healthy and blackholes 50% of production flows until the dataplane catches up. Always probe a dedicated dataplane health responder tied to policy readiness.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Build & Probe-Test an Internal Standard LB HA Ports Frontend',
        objectives: [
          'Configure HA Ports (`All / 0`), Floating IP (`true`), and `DipAvailability` monitoring.',
          'Verify `168.63.129.16` routing symmetry and `enableIPForwarding` across dual NVAs.'
        ],
        steps: [
          'Deploy a Standard Internal LB with HA Ports and Floating IP enabled in a sandbox Hub VNet.',
          'Verify both backend NVA NICs have `enableIPForwarding=true` and NSG permits `AzureLoadBalancer` (`168.63.129.16`).',
          'Simulate disabling the dataplane probe on NVA1 and observe `DipAvailability` drop to 50% within 10 seconds while traffic shifts seamlessly to NVA2.'
        ]
      },
      references: [
        {
          label: 'Azure Reference Architecture: Deploy Highly Available NVAs',
          url: 'https://learn.microsoft.com/en-us/azure/architecture/reference-architectures/dmz/nva-ha'
        },
        {
          label: 'Azure Standard Load Balancer Floating IP (DSR) Configuration',
          url: 'https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-floating-ip'
        },
        {
          label: 'Diagnose Azure Standard Load Balancer Health Probe Metrics',
          url: 'https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-standard-diagnostics'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 9. cloud-azure-er-fastpath-macsec
  // ---------------------------------------------------------------------------
  addTopic(
    cloud,
    cloudArchCat,
    subAzureCore,
    {
      id: 'cloud-azure-er-fastpath-macsec',
      title: 'Azure ExpressRoute Direct vs Provider, FastPath Bypass Limits, Private vs Microsoft Peering & LocalPref/Weight',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Optimize ExpressRoute throughput and latency using ExpressRoute Direct (10G/100G) with MACsec, UltraPerformance/ErGw3Az FastPath bypass rules, and BGP LocalPref/Weight symmetry.',
      tags: ['Azure', 'ExpressRoute', 'FastPath', 'MACsec', 'ExpressRoute Direct', 'BGP Weight', 'Private Peering'],
      overview: 'Azure ExpressRoute connects enterprise WANs directly to Microsoft Enterprise Edge (MSEE) routers over redundant Layer 3 BGP sessions—bypassing the public internet. Scaling past the virtual network gateway bottleneck requires **ExpressRoute FastPath** (which programs MSEE-to-VM host flows directly, bypassing the ExpressRoute Gateway VM), choosing **ExpressRoute Direct** (`10G`/`100G`) when **IEEE 802.1AE MACsec** encryption or 10G+ circuit speeds are mandatory, and steering active/active vs active/passive peering locations with **Local Preference / Weight** and **Connection Weight**.',
      keyConcepts: [
        {
          term: 'ExpressRoute Provider Circuit vs ExpressRoute Direct (10G / 100G)',
          detail: '**Provider Circuits** (50 Mbps–10 Gbps via Equinix/Megaport/Telco) share Microsoft edge port hardware with other tenants and DO NOT support MACsec. **ExpressRoute Direct** gives dedicated dual 10 Gbps or 100 Gbps physical ports straight into Microsoft MSEE routers, unlocking sub-40 Gbps aggregate circuit carving, MACsec L2 encryption, and 100 Gbps FastPath scale.'
        },
        {
          term: 'ExpressRoute FastPath Bypass & Architectural Limits',
          detail: 'Normally, every packet between on-prem and an Azure VM traverses the ExpressRoute Gateway VM in `GatewaySubnet` (`Standard`/`HighPerf`/`UltraPerformance`/`ErGw3Az`). Enabling **FastPath** (requires `UltraPerformance` or `ErGw3Az` SKU) programs data-plane flows directly from MSEE to destination VM hosts—cutting latency and gateway CPU bottlenecks. **Critical Limits**: FastPath does NOT support UDRs on `GatewaySubnet` (Wait: UDRs on VNet subnets work ONLY on newer FastPath enhancements or with caveats; specifically, FastPath bypasses UDRs on `GatewaySubnet` and previously bypassed Hub->Spoke peering/Private Endpoints unless explicitly supported on ExpressRoute Direct + `ErGw3Az` / Virtual WAN—always verify SKU/peering compatibility!).'
        },
        {
          term: 'Azure Private Peering vs Microsoft Peering',
          detail: '**Private Peering** exchanges RFC 1918 private prefixes (`2 BGP sessions`: Primary & Secondary MSEE) into Azure VNets. **Microsoft Peering** exchanges public IP prefixes (requiring customer-owned public IP NAT + Microsoft RPKI/WHOIS validation) for M365/Dynamics/PaaS public endpoints—generally replaced today by local internet breakout for M365.'
        },
        {
          term: 'BGP Local Preference / AS-Path vs Azure Connection Weight',
          detail: 'Inbound to on-premises: MSEE honors **BGP Local Preference**? No—on eBGP peerings, MSEE uses **Connection Weight** (set in Azure) -> **AS-Path Length** -> **MED** across two circuits in the same region! To prefer Circuit A over Circuit B from Azure toward on-prem, set higher Azure **Routing Weight** (`100` vs `0`) on the ExpressRoute Connection resource OR use shorter AS-Path on Circuit A.'
        }
      ],
      architectureDetails: [
        'Two-Router / Two-Peering Active-Active Design: Every ExpressRoute circuit includes TWO physical/logical links (`Primary` and `Secondary`) to two distinct MSEE routers in the same peering location. Never terminate both BGP sessions onto one single-chassis CE router—always terminate Primary on CE-1 and Secondary on CE-2, and pair with a second geographically diverse ExpressRoute peering location (e.g., Washington DC + Chicago) for regional resiliency.',
        'FastPath + Spoke Peering & UDR Caveat: Standard ExpressRoute FastPath skips the ExpressRoute Gateway ONLY for VMs inside the directly connected VNet (and with supported peering/Direct setups, peered spokes—while Private Link / UDRs on `GatewaySubnet` may fall back to the gateway or ignore `GatewaySubnet` UDRs!). Test exact flow path via VM captures and Gateway throughput counters before assuming FastPath handles NVA-steered traffic.',
        'Preconditions Before Enabling MACsec, FastPath, or Route Filter Changes: Verify `UltraPerformance` or `ErGw3Az` (Availability Zone redundant) Gateway SKU before enabling `ExpressRouteGatewayBypass`; ensure `GatewaySubnet` is `/27` or larger (never `/29`); and validate both Primary and Secondary MSEE BGP sessions report `Provisioned` and `Connected` before enabling MACsec `must-encrypt` (or test keys first).',
        'Operational Risk Warning: Advertising `0.0.0.0/0` over ExpressRoute Private Peering immediately forces ALL VMs in connected VNets (and Hub NVAs without explicit public overrides!) to send internet-bound traffic back to on-premises—AND breaks ExpressRoute Gateway control-plane/management paths if `GatewaySubnet` loses direct internet reachability.',
        'Deterministic Rollback Procedure: (1) Snapshot current `express-route auth` / connection `RoutingWeight`, Gateway SKU, and CE BGP `route-map`; (2) If FastPath breaks NVA inspection or Private Link reachability, immediately disable `express-route-gateway-bypass` on the connection (`az network vpn-connection update --express-route-gateway-bypass false`); (3) If a route leak or `0.0.0.0/0` breaks Hub traffic, filter the announcement outbound at the CE router and run `clear ip bgp` soft-out.'
      ],
      cliConfigs: [
        {
          title: 'Enable Zone-Redundant ExpressRoute Gateway, FastPath & Connection Routing Weight',
          platform: 'Azure CLI 2.x (ExpressRoute & Gateway)',
          code: `# 1. Deploy Zone-Redundant ErGw3Az ExpressRoute Gateway (supports FastPath & AZ resilience)
az network vnet-gateway create -g "$RG_HUB" -n "ERGW-HUB-AZ" \\
  --vnet "VNET-HUB" --gateway-type ExpressRoute --sku ErGw3Az \\
  --public-ip-addresses "PIP-ERGW-HUB-AZ"

# 2. Link ExpressRoute Circuit with FastPath bypass & Primary Routing Weight (200)
az network vpn-connection create -g "$RG_HUB" -n "CONN-ER-PRIMARY" \\
  --vnet-gateway1 "ERGW-HUB-AZ" --express-route-circuit2 "$ER_CIRCUIT_ID" \\
  --routing-weight 200 --express-route-gateway-bypass true`
        },
        {
          title: 'Inspect ExpressRoute BGP Peering, Learned Routes, ARP Table & MACsec (Read-Only)',
          platform: 'Azure CLI 2.x (ExpressRoute MSEE Diagnostics)',
          code: `# 1. Inspect ExpressRoute Circuit state, SKU, Service Provider & Peering status
az network express-route show -g "$RG_NET" -n "$ER_NAME"

# 2. Query live MSEE BGP Route Table directly from Microsoft Edge Routers (Primary path)
az network express-route list-route-tables -g "$RG_NET" -n "$ER_NAME" \\
  --peering-name "AzurePrivatePeering" --path "Primary" -o table

# 3. Query MSEE ARP Table & BGP Summary to prove L2/L3 neighbor health
az network express-route list-route-tables-summary -g "$RG_NET" -n "$ER_NAME" \\
  --peering-name "AzurePrivatePeering" --path "Primary" -o table
az network express-route list-arp-tables -g "$RG_NET" -n "$ER_NAME" \\
  --peering-name "AzurePrivatePeering" --path "Primary" -o table`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `list-route-tables-summary` displays both `Primary` and `Secondary` MSEE BGP neighbors (`State/PfxRcd > 0`, `Up/Down` steady). `list-route-tables` lists Azure Hub/Spoke supernets advertised to on-prem alongside learned on-prem prefixes, while the ExpressRoute Connection confirms `expressRouteGatewayBypass: true` (`ErGw3Az`) with `routingWeight: 200`.',
      comparisonTable: {
        title: 'Azure ExpressRoute Gateway SKUs & FastPath Architecture',
        headers: ['Component / SKU', 'Throughput & AZ Support', 'Supports FastPath?', 'Key Enterprise Constraint'],
        rows: [
          ['Standard / HighPerf GW', '1–2 Gbps; Non-AZ', 'No', 'Legacy; vulnerable to single-zone outage'],
          ['UltraPerformance GW', 'Up to 10 Gbps; Non-AZ', 'Yes', 'High bandwidth, lacks Availability Zone redundancy'],
          ['ErGw3Az / ErGwScale', 'Up to 10–40 Gbps; Zone-Redundant', 'Yes', 'Preferred 2026 enterprise SKU; `/27` GatewaySubnet minimum'],
          ['ExpressRoute Direct (10G/100G)', 'Dedicated 10G/100G MSEE Ports', 'Yes (with ErGw3Az/vWAN)', 'Unlocks IEEE 802.1AE MACsec & sub-40G circuit carving']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ExpressRoute Private Peering shows `Provisioned`, yet on-prem cannot reach Azure VMs (`list-route-tables-summary` shows `Idle` or `Active` on Primary MSEE).',
          causes: [
            'Customer edge router VLAN tag (802.1Q / QinQ), `/30` peering subnet IP, or BGP MD5 hash mismatches Microsoft MSEE configuration.',
            'Layer 2 ARP failure between carrier demarcation / CE router and MSEE (`list-arp-tables` empty).'
          ],
          resolution: [
            'Run `az network express-route list-arp-tables` for both `Primary` and `Secondary` paths to verify L2 MAC resolution before debugging BGP.',
            'Confirm exact `/30` IP pair (`Primary` uses first `/30`, `Secondary` uses second `/30`), VLAN ID, and customer ASN match Azure portal/CLI settings.'
          ]
        },
        {
          symptom: 'After upgrading to `ErGw3Az` and enabling FastPath (`--express-route-gateway-bypass true`), on-prem-to-spoke traffic skips the Hub firewall UDR.',
          causes: [
            'FastPath steers traffic directly between MSEE and destination VM hosts, bypassing the ExpressRoute Gateway VM and `GatewaySubnet` UDR inspection depending on SKU/peering support.',
            'Or spoke VNet peering lacks `UseRemoteGateways` / Hub NVA UDR synchronization.'
          ],
          resolution: [
            'Inspect VM NIC effective routes and Hub NVA session logs to confirm whether flows bypass the NVA.',
            'Disable FastPath (`--express-route-gateway-bypass false`) when traffic must traverse a `GatewaySubnet` UDR -> Hub NVA, or adopt Azure vWAN Routing Intent.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'What is the architectural difference between ExpressRoute Provider circuits and ExpressRoute Direct regarding MACsec and FastPath scale?',
          a: 'Provider circuits share Microsoft edge ports across multiple customers at an exchange (Equinix/Megaport), so IEEE 802.1AE L2 **MACsec** is unavailable and circuit speeds cap at 10 Gbps. **ExpressRoute Direct** dedicates dual 10 Gbps or 100 Gbps physical MSEE ports exclusively to your organization, enabling MACsec wire-rate encryption and high-capacity FastPath throughput.',
          difficulty: 'Principal'
        },
        {
          q: 'How do you deterministically steer Azure-to-on-premises return traffic onto Circuit-A over Circuit-B when both advertise the exact same `/16` prefix?',
          a: 'Use Azure’s **Connection Routing Weight** (e.g., `200` on Connection-A vs `0` on Connection-B) so the ExpressRoute Gateway prefers Connection-A, OR make the BGP **AS-Path** shorter on Circuit-A at the MSEE boundary. Remember that Longest Prefix Match still overrides both if Circuit-B ever advertises a more specific `/24`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: ExpressRoute MSEE Route Table Diagnostics & FastPath Design Audit',
        objectives: [
          'Interpret MSEE `list-route-tables` and `list-arp-tables` diagnostic outputs.',
          'Validate `ErGw3Az` + `routing-weight` failover and FastPath UDR tradeoffs.'
        ],
        steps: [
          'Document the dual `/30` peering IPs, QinQ outer/inner tags, and `200` vs `100` routing weights for a redundant dual-metro ExpressRoute design.',
          'Run (or review syntax for) `az network express-route list-arp-tables` and `list-route-tables-summary` across `Primary` and `Secondary` paths.',
          'Verify rollback steps (`--express-route-gateway-bypass false`) if FastPath bypasses required NVA inspection.'
        ]
      },
      references: [
        {
          label: 'Azure ExpressRoute Virtual Network Gateways & FastPath Guide',
          url: 'https://learn.microsoft.com/en-us/azure/expressroute/expressroute-about-virtual-network-gateways'
        },
        {
          label: 'Azure ExpressRoute Routing & BGP Path Selection',
          url: 'https://learn.microsoft.com/en-us/azure/expressroute/expressroute-routing'
        },
        {
          label: 'Configure MACsec on Azure ExpressRoute Direct',
          url: 'https://learn.microsoft.com/en-us/azure/expressroute/expressroute-howto-macsec'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 10. cloud-azure-vwan-routing-intent
  // ---------------------------------------------------------------------------
  addTopic(
    cloud,
    cloudArchCat,
    subAzureCore,
    {
      id: 'cloud-azure-vwan-routing-intent',
      title: 'Azure Virtual WAN Routing Intent Policies, Hub Route Tables vs Effective Routes & NVA SaaS Integration',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Replace brittle manual vWAN Hub route tables with declarative Routing Intent (`Internet Traffic` & `Private Traffic`) across Azure Firewall or Integrated SaaS NVAs.',
      tags: ['Azure', 'Virtual WAN', 'vWAN', 'Routing Intent', 'Secured Hub', 'SaaS NVA', 'Effective Routes'],
      overview: 'Before **Azure Virtual WAN Routing Intent**, steering spoke-to-spoke, spoke-to-branch, and internet traffic through a firewall inside a vWAN Hub required complex manual static routes across `defaultRouteTable` and custom hub route tables—breaking easily when multi-hub inter-region traffic arrived. **Routing Intent** transforms vWAN into a declarative policy engine: enabling `Internet Traffic` and/or `Private Traffic` policies automatically reprograms every Hub Route Table, ExpressRoute/VPN branch propagation, and Inter-Hub link symmetrically via Azure Firewall or integrated third-party SaaS NVAs.',
      keyConcepts: [
        {
          term: 'Routing Intent: Internet Traffic vs Private Traffic Policies',
          detail: 'Enabling **Internet Traffic Policy** sends `0.0.0.0/0` from all VNet spokes (and optionally branches via `PropagateDefaultRoute=true`) to the Hub Firewall/NVA. Enabling **Private Traffic Policy** intercepts RFC 1918 (`10/8`, `172.16/12`, `192.168/16`) across VNet-to-VNet, VNet-to-Branch (ER/VPN), AND Hub-to-Hub flows via the Hub Firewall/NVA.'
        },
        {
          term: 'Hub Route Tables (`defaultRouteTable` / `noneRouteTable`) vs Routing Intent',
          detail: 'With Routing Intent ON, custom static next-hop steering inside `defaultRouteTable` is replaced by Azure-managed Routing Policies—and the `defaultRouteTable` effective routes show `NextHop: Azure Firewall / SaaS NVA` automatically. Wait: if a spoke VNet MUST bypass inspection (e.g., dedicated isolated lab), associate it with `noneRouteTable` or exclude its prefix from Routing Intent (`PrivateTraffic` bypass prefixes? Actually `noneRouteTable` isolates or keeps local).'
        },
        {
          term: 'SaaS-Integrated NVA inside Virtual Hub (Palo Alto / Check Point / Fortinet / SD-WAN)',
          detail: 'Unlike DIY VM NVAs in an external VNet, **vWAN Integrated NVAs** deploy directly inside the Microsoft-managed Virtual Hub (`NetworkVirtualAppliance` resource with scale units), peer natively over BGP with the Virtual Hub Router (`ASN 65515`), and serve as valid Routing Intent next-hops alongside Azure Firewall.'
        },
        {
          term: 'Hub Effective Routes & Multi-Hub Inspection Symmetry',
          detail: 'In multi-hub vWAN deployments with `Private Traffic` Routing Intent enabled on BOTH Hub-1 and Hub-2, flows from Hub-1 Spoke to Hub-2 Spoke traverse Hub-1 Firewall -> Inter-Hub -> Hub-2 Firewall symmetrically without asymmetric bypass.'
        }
      ],
      architectureDetails: [
        'Why Mixing Legacy Manual vWAN Static Routes with Routing Intent Fails: Azure blocks enabling Routing Intent if legacy Secured Hub routing policies or custom conflicting static routes remain attached to `defaultRouteTable`. Migrating from manual Secured Hub routing requires clearing old `0.0.0.0/0` / RFC 1918 manual policies first and letting Routing Intent take sole ownership.',
        'Bypassing Private Inspection for Specific Workloads (`Routing Intent Bypass`): Not every flow belongs in a stateful firewall (for example, high-volume backup replication or latency-critical ExpressRoute storage paths). Routing Intent supports explicit prefix exclusions or separate non-Routing-Intent hubs/custom isolation tables (`noneRouteTable`)—plan exclusions upfront to avoid saturating NVA scale units.',
        'Preconditions Before Enabling vWAN Routing Intent: Verify Azure Firewall (`az network firewall`) or Integrated SaaS NVA is already deployed and healthy inside the target Virtual Hub; confirm NO ExpressRoute/VPN branch advertises an overlapping `0.0.0.0/0` conflict unless forced-tunneling rules align; and test `get-effective-routes` on the Hub Router (`defaultRouteTable`) pre- and post-change.',
        'Operational Risk Warning: Toggling `Private Traffic` Routing Intent inside a live Virtual Hub causes a transient routing reprogram across EVERY connected VNet spoke and ExpressRoute/VPN gateway simultaneously—potentially dropping active stateful sessions if spokes previously routed directly via hub router without passing through the firewall.',
        'Deterministic Rollback Procedure: (1) Export current `az network vhub route-table` definitions and `routing-intent` JSON state before applying edits; (2) If spoke-to-spoke or branch connectivity breaks after enabling Routing Intent, remove or update the `routing-intent` resource (`az network vhub routing-intent delete` or revert `routingConfigurations`) during the change window and confirm `get-effective-routes` restores direct Virtual Hub forwarding.'
      ],
      cliConfigs: [
        {
          title: 'Configure Azure vWAN Routing Intent for Private & Internet Inspection via Hub Firewall',
          platform: 'Azure CLI 2.x (Virtual WAN Routing Intent)',
          code: `# 1. Inspect existing Virtual Hub & Firewall/NVA resource ID before creating Routing Intent
az network vhub show -g "$RG_VWAN" -n "$VHUB_NAME" \\
  --query "{ID:id,RouterState:routingState,ASN:virtualRouterAsn,IPs:virtualRouterIps}"

# 2. Create declarative Routing Intent policy sending Private + Internet via Hub Firewall/NVA
az network vhub routing-intent create -g "$RG_VWAN" --vhub-name "$VHUB_NAME" \\
  -n "HUB-ROUTING-INTENT" \\
  --routing-policies '[
    {
      "name": "InternetTrafficPolicy",
      "destinations": ["Internet"],
      "nextHop": "'"$HUB_FW_OR_NVA_ID"'"
    },
    {
      "name": "PrivateTrafficPolicy",
      "destinations": ["PrivateTraffic"],
      "nextHop": "'"$HUB_FW_OR_NVA_ID"'"
    }
  ]'`
        },
        {
          title: 'Inspect Virtual Hub Effective Routes & Routing Intent State (Read-Only)',
          platform: 'Azure CLI 2.x (vWAN Hub Route Diagnostics)',
          code: `# 1. Verify Routing Intent provisioning state and next-hop target
az network vhub routing-intent show -g "$RG_VWAN" --vhub-name "$VHUB_NAME" -n "HUB-ROUTING-INTENT"

# 2. Inspect Effective Routes inside the Virtual Hub defaultRouteTable (proves NextHop = Firewall/NVA)
az network vhub get-effective-routes -g "$RG_VWAN" -n "$VHUB_NAME" \\
  --resource-type RouteTable --resource-id "$DEFAULT_HUB_RT_ID" -o table

# 3. Verify VNet Connection propagation & associated route table
az network vhub connection list -g "$RG_VWAN" --vhub-name "$VHUB_NAME" -o table`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `routing-intent show` reports `provisioningState: Succeeded` with both `InternetTrafficPolicy` and `PrivateTrafficPolicy` targeting `$HUB_FW_OR_NVA_ID`. `get-effective-routes` on `defaultRouteTable` shows `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, and `0.0.0.0/0` next-hopping cleanly to the Hub Firewall/NVA across all propagated spokes and branches.',
      comparisonTable: {
        title: 'Azure vWAN Routing Intent vs Legacy Manual Secured Hub vs DIY Hub VNet',
        headers: ['Architecture Model', 'East-West & Branch Inspection Setup', 'Multi-Hub Symmetry', 'Operational Overhead'],
        rows: [
          ['vWAN + Routing Intent', 'Declarative `PrivateTraffic` + `Internet` toggle', 'Native multi-hub symmetric firewall traversal', 'Lowest — auto-programs spokes & branches'],
          ['Legacy vWAN Secured Hub', 'Manual static routes in `defaultRouteTable`', 'Complex manual inter-hub static route coordination', 'Medium/High — brittle on hub expansions'],
          ['DIY Hub VNet + Route Server', 'Per-subnet UDRs on every spoke + ILB + ARS BGP', 'Requires external peering / ExpressRoute hairpins', 'Highest — full VNet UDR & NVA HA management'],
          ['vWAN Integrated SaaS NVA', 'NVA inside Virtual Hub + Routing Intent', 'Native BGP/Routing Intent inside vHub', 'Low — Microsoft manages vHub scale & NVA lifecycle']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Enabling `routing-intent create` fails with `Conflict` or `ExistingStaticRoutesNotAllowed` on the Virtual Hub.',
          causes: [
            'Old Secured Hub static policies or manual static routes (`0.0.0.0/0`, RFC 1918) remain configured in `defaultRouteTable` or custom hub route tables.',
            'Target Hub Firewall / SaaS NVA is still provisioning or located in a different Virtual Hub.'
          ],
          resolution: [
            'Export and remove legacy manual Secured Hub static routes / Azure Firewall Manager legacy policies on that hub first.',
            'Confirm the target Firewall/NVA resides inside the exact same Virtual Hub and retry `routing-intent create`.'
          ]
        },
        {
          symptom: 'Spoke VMs can reach the Internet through Routing Intent, yet ExpressRoute branch traffic bypasses the Hub Firewall.',
          causes: [
            'Only `InternetTrafficPolicy` was enabled in Routing Intent without `PrivateTrafficPolicy`.',
            'Or the ExpressRoute Gateway connection in the Virtual Hub was omitted from propagating/associating with `defaultRouteTable`.'
          ],
          resolution: [
            'Inspect `az network vhub routing-intent show` and ensure `PrivateTraffic` destination policy is included.',
            'Run `get-effective-routes` on `defaultRouteTable` and verify ExpressRoute learned prefixes route via the Hub Firewall/NVA.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How does Azure Virtual WAN Routing Intent simplify multi-hub Private Traffic inspection compared to legacy manual Virtual Hub route tables?',
          a: 'Previously, inspecting cross-hub traffic required manually maintaining static RFC 1918 routes and custom route tables on each Virtual Hub—easily causing asymmetric bypass across inter-hub links. Routing Intent automatically enforces `PrivateTraffic` (`10/8`, `172.16/12`, `192.168/16`) through each hub’s Firewall or SaaS NVA across spokes, branches, and inter-hub paths via one declarative policy.',
          difficulty: 'Principal'
        },
        {
          q: 'Can you deploy a standard standalone third-party NVA VM inside an external VNet and point Virtual WAN Routing Intent directly to its ILB IP?',
          a: 'No—Routing Intent `nextHop` only accepts **Azure Firewall inside the Virtual Hub** or a Microsoft-certified **Integrated SaaS NVA** deployed natively inside the Virtual Hub (`NetworkVirtualAppliance` resource). External DIY Hub NVAs must connect via a spoke peering or BGP peer without Routing Intent ownership.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Audit Virtual Hub Effective Routes & Routing Intent Transitions',
        objectives: [
          'Compare `get-effective-routes` on `defaultRouteTable` with and without `PrivateTraffic` Routing Intent.',
          'Validate deterministic policy deletion/rollback workflow.'
        ],
        steps: [
          'In an Azure sandbox (or vWAN architecture template), review `az network vhub get-effective-routes` on a Standard Virtual Hub.',
          'Apply `InternetTrafficPolicy` and `PrivateTrafficPolicy` targeting the Hub Firewall/NVA.',
          'Confirm spoke VNet NIC `show-effective-route-table` reflects `0.0.0.0/0` and RFC 1918 steering via the Hub router -> Firewall, and document rollback.'
        ]
      },
      references: [
        {
          label: 'Configure Routing Intent and Policies in Azure Virtual WAN',
          url: 'https://learn.microsoft.com/en-us/azure/virtual-wan/how-to-routing-policies'
        },
        {
          label: 'About Virtual Hub Routing & Effective Routes in Azure vWAN',
          url: 'https://learn.microsoft.com/en-us/azure/virtual-wan/about-virtual-hub-routing'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 11. cloud-azure-privatelink-nat-snat
  // ---------------------------------------------------------------------------
  addTopic(
    cloud,
    cloudArchCat,
    subAzureCore,
    {
      id: 'cloud-azure-privatelink-nat-snat',
      title: 'Azure Private Endpoint DNS Zone Architecture, SNAT Port Exhaustion on Standard LB vs NAT Gateway',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Centralize Azure Private Link `privatelink.*` DNS zones with Private Resolver and eliminate Standard Load Balancer SNAT port exhaustion using Azure NAT Gateway (64,512 ports/IP).',
      tags: ['Azure', 'Private Endpoint', 'Private DNS', 'SNAT Exhaustion', 'NAT Gateway', 'Standard LB'],
      overview: 'Enterprise Azure workloads suffer two recurring platform-layer failures: fractured **`privatelink.*` DNS zone resolution** across hub-and-spoke VNets and **SNAT port exhaustion** when high-concurrency microservices share an Azure Standard Load Balancer outbound pool. Centralizing Azure Private DNS Zones alongside Azure DNS Private Resolver keeps TLS certificates valid seamlessly across cloud and on-prem, while attaching an **Azure NAT Gateway** (`64,512` dynamic SNAT ports per Public IP, up to `16` IPs) permanently replaces legacy fixed-allocation Standard LB outbound SNAT and retiring Default Outbound Access.',
      keyConcepts: [
        {
          term: 'Private Endpoint CNAME Resolution & Centralized `privatelink.*` Zones',
          detail: 'Deploying a Private Endpoint for `acct.blob.core.windows.net` creates a public DNS CNAME pointing to `acct.privatelink.blob.core.windows.net` plus an `A` record inside your linked Private DNS Zone (`privatelink.blob.core.windows.net -> 10.20.4.8`). NEVER create duplicate `privatelink.blob.core.windows.net` zones per spoke subscription—host ONE centralized Private DNS Zone per PaaS service in the Hub Connectivity subscription and link spoke VNets + Private Resolver VNet.'
        },
        {
          term: 'Standard Load Balancer SNAT Fixed Port Allocation Trap',
          detail: 'When a VM uses a Standard Load Balancer Outbound Rule (default dynamic allocation), Azure pre-allocates fixed blocks of SNAT ports per backend VM (`1,024` ports for `<=50` VMs; dropping to `128` ports when `>1,000` VMs exist!). One busy VM opening `1,100` concurrent outbound connections to a single endpoint drops packets even though 99% of sibling VM SNAT allocations sit completely idle!'
        },
        {
          term: 'Azure NAT Gateway Dynamic SNAT Pool (64,512 Ports/IP)',
          detail: 'Azure NAT Gateway assigns up to **64,512 SNAT ports per Public IP** (up to **16 Public IPs** or a `/28` Public IP Prefix -> >1M SNAT ports) dynamically on demand across ALL VMs in attached subnets. Any VM can burst to tens of thousands of outbound connections without pre-carved per-VM limits, and NAT Gateway cleanly replaces retiring Default Outbound Access.'
        },
        {
          term: 'Private Endpoint Network Policies (NSG & UDR Support)',
          detail: 'Historically, Private Endpoints bypassed subnet NSGs and UDRs completely (`Disabled`). Modern subnets should set `--private-endpoint-network-policies Enabled` (or `NetworkSecurityGroupEnabled`/`RouteTableEnabled`) so Hub firewalls and NSGs inspect or restrict Private Endpoint access consistently.'
        }
      ],
      architectureDetails: [
        'Preventing Split-Zone Private DNS Drift via Azure Policy: If decentralized application teams create their own Private DNS Zones (`privatelink.blob.core.windows.net`) inside spoke subscriptions during Terraform runs, spoke A cannot resolve spoke B’s Storage Private Endpoint. Enforce an Azure Policy (`DeployIfNotExists` / `Deny`) pointing all Private Endpoint `PrivateDnsZoneGroup` registrations exclusively to the central Hub Private DNS Zone.',
        'Outbound Precedence Hierarchy in Azure Subnets: Remember Azure’s exact outbound priority order: (1) Instance-level Public IP on VM NIC -> (2) **Azure NAT Gateway** associated with subnet -> (3) Standard Load Balancer Outbound Rule. Attaching a NAT Gateway to a subnet AUTOMATICALLY overrides Standard LB default SNAT for outbound internet traffic while leaving inbound Standard LB load-balancing intact!',
        'Preconditions Before Attaching NAT Gateway or Centralizing Private DNS Zones: Verify NAT Gateway and target subnet reside in the same Azure region and availability zone configuration (`Zone-redundant` vs specific zone or non-zonal matching); confirm `PrivateDnsZone` VNet links do not auto-register unless intended; and verify outbound IP allowlists at external third-party partners include the new NAT Gateway Public IP/Prefix BEFORE cutover.',
        'Operational Risk Warning: Attaching an Azure NAT Gateway to an active subnet changes the outbound source Public IP for EVERY VM in that subnet immediately—breaking external IP-whitelisted APIs and terminating active SNAT sessions mapped to the previous Standard LB Public IP; similarly, creating a linked `privatelink.*` zone without migrating existing PaaS records causes `NXDOMAIN` for un-migrated public storage accounts.',
        'Deterministic Rollback Procedure: (1) Before migrating outbound SNAT, retain the previous Standard LB Outbound Rule and document external partner IP allowlists; (2) If external integrations reject the new NAT Gateway Public IP, detach the NAT Gateway from the subnet (`az network vnet subnet update --remove natGateway`) so outbound instantly reverts to the Standard LB Outbound Rule; (3) For Private DNS regressions, remove the faulty VNet link or stale `A` record (`az network private-dns record-set a delete`) and wait for short TTL (`10–300s`) cache expiry.'
      ],
      cliConfigs: [
        {
          title: 'Deploy Azure NAT Gateway & Associate to Spoke Subnets (Fixing SNAT Exhaustion)',
          platform: 'Azure CLI 2.x (NAT Gateway & Private DNS)',
          code: `# 1. Allocate Standard Static Public IP & create Zone-Redundant / Zonal NAT Gateway
az network public-ip create -g "$RG_NET" -n "PIP-NATGW-PROD" --sku Standard --allocation-method Static
az network nat gateway create -g "$RG_NET" -n "NATGW-PROD" \\
  --public-ip-addresses "PIP-NATGW-PROD" --idle-timeout 10

# 2. Attach NAT Gateway to private app subnet (instantly scales to 64,512 dynamic SNAT ports/IP)
az network vnet subnet update -g "$RG_APP" --vnet-name "VNET-APP" -n "snet-app-tier" \\
  --nat-gateway "NATGW-PROD"

# 3. Enable NSG & Route Table enforcement on Private Endpoint subnet
az network vnet subnet update -g "$RG_APP" --vnet-name "VNET-APP" -n "snet-privatelink" \\
  --private-endpoint-network-policies Enabled`
        },
        {
          title: 'Audit SNAT Port Exhaustion Metrics & Private DNS Zone Links (Read-Only)',
          platform: 'Azure CLI 2.x & Azure Monitor (Read-Only)',
          code: `# 1. Check Standard Load Balancer SNAT Connection Count vs Failed SNAT Connections
az monitor metrics list --resource "$SLB_RESOURCE_ID" \\
  --metric "SnatConnectionCount" --aggregation Total --interval PT5M \\
  --filter "ConnectionState eq 'Failed'" -o table

# 2. Check NAT Gateway SNAT Connection Count & Packet Drops
az monitor metrics list --resource "$NATGW_RESOURCE_ID" \\
  --metric "SNATConnectionCount" --aggregation Total --interval PT5M -o table

# 3. Inspect Centralized Private DNS Zone links & Private Endpoint A records
az network private-dns link vnet list -g "$RG_DNS" --zone-name "privatelink.blob.core.windows.net" -o table
az network private-dns record-set a list -g "$RG_DNS" --zone-name "privatelink.blob.core.windows.net" -o table`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `az monitor metrics list` on `$SLB_RESOURCE_ID` previously showed failed SNAT spikes (`ConnectionState eq Failed > 0`) during burst API calls; after attaching `$NATGW_PROD`, `NATGW` `SNATConnectionCount` reports active dynamic reuse across up to 64,512 ports with zero drops. `private-dns link vnet list` confirms Hub Resolver VNet and Spoke VNets linked cleanly to one central `privatelink.blob.core.windows.net` zone.',
      comparisonTable: {
        title: 'Azure Outbound SNAT & Private Service Access Comparison',
        headers: ['Service / Mechanism', 'SNAT Port Allocation Model', 'Inbound Access Allowed?', 'Enterprise Scale & Cost Verdict'],
        rows: [
          ['Default Outbound Access (Legacy)', 'Implicit non-static Microsoft IP', 'No', 'Retiring (blocked on new subnets); unpredictable egress IP'],
          ['Standard LB Outbound Rule', 'Fixed static blocks per VM (128–1,024 ports)', 'Yes (if inbound LB rules exist)', 'Prone to SNAT exhaustion when single VM bursts connections'],
          ['Azure NAT Gateway', 'Dynamic 64,512 ports/IP shared across subnet (max 16 IPs)', 'No (Outbound-only stateful)', 'Best-practice production SNAT; zero idle per-VM waste'],
          ['Azure Private Endpoint', 'Eliminates SNAT completely (internal VNet NIC)', 'Consumer -> PaaS over private IP', 'Lowest latency, stays off public internet, Central Private DNS required']
        ]
      },
      troubleshooting: [
        {
          symptom: 'AKS pods or App Service VMs behind a Standard Load Balancer fail outbound HTTPS calls with connection timeouts during batch jobs, while overall CPU and network bandwidth are <15%.',
          causes: [
            'Standard LB fixed per-VM SNAT port allocation (`1,024` or fewer ports) exhausted on individual nodes (`SnatConnectionCount ConnectionState=Failed > 0`).',
            'Short-lived TCP connections held in `TIME_WAIT` / idle timeout (`4–10 min`) cannot be reclaimed quickly.'
          ],
          resolution: [
            'Query `SnatConnectionCount` filtered by `ConnectionState eq Failed` in Azure Monitor.',
            'Attach an **Azure NAT Gateway** (`64,512` dynamic ports/IP) to the workload subnet (and update external allowlists to the NAT Gateway Public IP).'
          ]
        },
        {
          symptom: 'On-premises workloads resolve `proddata.blob.core.windows.net` to a public Azure IP (`20.x.x.x`), while VMs inside Hub VNet resolve `10.20.4.8`.',
          causes: [
            'On-prem DNS lacks a conditional forwarder for `blob.core.windows.net` pointing to the Azure DNS Private Resolver Inbound Endpoint (`10.10.0.4`), OR `privatelink.blob.core.windows.net` is not linked to the Hub Resolver VNet.',
            'Wait: forward `blob.core.windows.net` (NOT `privatelink.blob.core.windows.net` only!) or ensure public CNAME resolution redirects cleanly into the Azure Resolver.'
          ],
          resolution: [
            'Configure on-prem AD/BIND conditional forwarder for `blob.core.windows.net` -> Azure Private Resolver Inbound IP.',
            'Verify `privatelink.blob.core.windows.net` is linked to the Resolver VNet via `private-dns link vnet list`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can an Azure VM behind a Standard Load Balancer suffer SNAT port exhaustion at just 1,100 concurrent connections to one external API, even when 10 other VMs in the same backend pool are idle?',
          a: 'Standard Load Balancer pre-allocates SNAT ports statically per backend VM instance (for example, `1,024` ports per VM by default for small pools, and even fewer as the pool scales). Idle ports assigned to VMs 2–10 CANNOT be borrowed by VM 1. Azure NAT Gateway solves this with a dynamic subnet-wide pool of `64,512` SNAT ports per Public IP allocated on demand.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does deploying duplicate `privatelink.blob.core.windows.net` Private DNS Zones in each Azure spoke subscription break centralized on-premises resolution?',
          a: 'An Azure VNet can link to at most ONE Private DNS Zone with the same name (`privatelink.blob.core.windows.net`). If Spoke-1 and Spoke-2 each create local zones, the Hub Private DNS Resolver can only link to ONE of them—leaving all other spokes’ Private Endpoints invisible to on-premises and cross-spoke workloads. Always centralize one `privatelink.*` zone per PaaS type in the Hub Connectivity subscription.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Centralize `privatelink` DNS & Migrate Outbound SNAT to Azure NAT Gateway',
        objectives: [
          'Verify Standard LB vs NAT Gateway SNAT port scaling and outbound precedence.',
          'Validate centralized Private DNS Zone VNet linking and Private Endpoint Network Policies.'
        ],
        steps: [
          'Attach an Azure NAT Gateway to a sandbox workload subnet and confirm outbound public IP shifts cleanly via `curl https://ifconfig.me` (or approved test target).',
          'Query `SNATConnectionCount` in Azure Monitor and enable `--private-endpoint-network-policies Enabled` on the endpoint subnet.',
          'Link a centralized `privatelink.blob.core.windows.net` zone to both spoke and hub resolver VNets and confirm `dig`/`nslookup` returns the `10.x` private IP.'
        ]
      },
      references: [
        {
          label: 'Azure Private Endpoint DNS Configuration & Hub-Spoke Architecture',
          url: 'https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-dns'
        },
        {
          label: 'Azure NAT Gateway Overview & SNAT Port Scaling',
          url: 'https://learn.microsoft.com/en-us/azure/nat-gateway/nat-overview'
        },
        {
          label: 'Azure Load Balancer Outbound Connections & SNAT Exhaustion',
          url: 'https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-outbound-connections'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 12. cloud-finops-flowlogs-observability
  // ---------------------------------------------------------------------------
  addTopic(
    cloud,
    cloudSecObsCat,
    subCloudObs,
    {
      id: 'cloud-finops-flowlogs-observability',
      title: 'AWS VPC Flow Logs v5 / Azure NSG/VNet Flow Logs + Traffic Analytics, Cross-AZ FinOps & Egress Triage',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Diagnose silent packet drops and multi-thousand-dollar cross-AZ data-transfer leaks using AWS VPC Flow Logs v5 (`traffic-path`/`pkt-dstaddr`) and Azure VNet Flow Logs + Traffic Analytics.',
      tags: ['FinOps', 'VPC Flow Logs v5', 'Azure VNet Flow Logs', 'Traffic Analytics', 'Cross-AZ', 'Data Transfer'],
      overview: 'Cloud network engineering does not stop at reachability—invisible **cross-AZ data transfer (`$0.02/GB` round-trip)**, unmonitored NAT Gateway egress (`$0.045/GB`), and noisy `REJECT` scans routinely double monthly cloud network bills while masking security anomalies. Using **AWS VPC Flow Logs v5** custom fields (`pkt-srcaddr`, `pkt-dstaddr`, `flow-direction`, `traffic-path`, `sublocation-id`) and **Azure VNet Flow Logs + Traffic Analytics** (succeeding retiring NSG Flow Logs) turns raw L3/L4 metadata into pinpoint architectural FinOps and security root-cause evidence.',
      keyConcepts: [
        {
          term: 'AWS VPC Flow Logs v5 Custom Fields (`pkt-*` & `traffic-path`)',
          detail: 'Default Flow Logs v2 only show `srcaddr`/`dstaddr` (post-NAT/ENI view) and hide AWS service/path context. **v5 custom format** adds `pkt-srcaddr`/`pkt-dstaddr` (true pod/client IPs behind NAT/NLB/EKS), `az-id`, `flow-direction` (`ingress`/`egress`), `pkt-dst-aws-service` (`S3`, `EC2`), and `traffic-path` (`1`=intra-VPC, `2`=IGW, `7`=TGW, `8`=VPC Endpoint)—instantly exposing S3 traffic leaking through NAT Gateways instead of Gateway Endpoints!'
        },
        {
          term: 'Azure VNet Flow Logs v2 vs Retiring NSG Flow Logs',
          detail: 'Microsoft is retiring **NSG Flow Logs** (creation disabled starting June 2025, full retirement September 2027) in favor of **VNet Flow Logs** attached directly at the Virtual Network / Subnet / NIC level. VNet Flow Logs capture ALL IP flows—even on subnets without NSGs and across Private Endpoints/Load Balancers—recording flow state (`B`=Begin, `C`=Continuing, `E`=End), direction, and byte/packet counts in Parquet/JSON.'
        },
        {
          term: 'Azure Traffic Analytics & Malicious / Inter-AZ Insights',
          detail: 'Enabling **Traffic Analytics** (10-minute vs 60-minute aggregation) ingests VNet Flow Logs into Log Analytics to enrich raw IPs with Azure topology metadata—surfacing top cross-region/inter-AZ talkers, exposed public endpoints, and Microsoft Threat Intelligence malicious IP hits.'
        },
        {
          term: 'Cross-AZ & Egress FinOps Attribution',
          detail: 'Every cross-AZ packet inside AWS (`us-east-1a -> us-east-1b`) or Azure (`Zone 1 -> Zone 2`) incurs inter-zone data transfer fees (`~$0.01/GB` out + `$0.01/GB` in = `$0.02/GB` effective, plus `$0.02/GB` TGW if crossing Transit Gateway!). Flow Logs partitioned by `az-id` + `az` / `bytes` let FinOps teams calculate exact GB/month per workload pair and justify AZ-affinity (`Topology Aware Routing` / `TargetGroup` AZ-local).'
        }
      ],
      architectureDetails: [
        'Why Parquet + S3 Partitioning Beats Raw Text Logs in CloudWatch at Scale: Streaming multi-Gbps VPC Flow Logs into CloudWatch Logs costs `$0.50/GB` ingestion—often costing MORE than the underlying cross-AZ data leak! Writing AWS Flow Logs v5 directly to S3 in **Apache Parquet** with **Hive-compatible prefixes + hourly partitions** allows serverless AWS Athena SQL queries at a fraction of CloudWatch ingestion cost.',
        'Decoding `traffic-path` & `pkt-dst-aws-service` to Catch NAT Leaks: Querying Athena for `WHERE pkt_dst_aws_service = \'S3\' AND traffic_path = \'2\'` (IGW/NAT GW path) immediately quantifies how many terabytes of S3 backup traffic are paying `$0.045/GB` NAT processing instead of `$0/GB` Gateway Endpoint (`traffic_path = \'8\'`).',
        'Preconditions Before Enabling Organization-Wide Flow Logs or Traffic Analytics: Exclude noisy health-check / internal telemetry sinks or apply `10-minute` aggregation carefully on multi-TB hubs (Traffic Analytics per-GB processing + Log Analytics ingestion scales linearly with flow volume); verify S3 lifecycle expiration (`30–90 days`) and Storage Account retention policies; and ensure KMS/CMK permissions allow VPC Flow Logs / Network Watcher service principals.',
        'Operational Risk Warning: Enabling un-aggregated `1-minute` Flow Logs + Traffic Analytics across a 40 Gbps Central Inspection Hub without retention limits or S3 lifecycle rules creates unexpected Log Analytics / S3 bill spikes (`>$10k/mo`) that dwarf the FinOps leak being investigated.',
        'Deterministic Rollback Procedure: (1) If Flow Log ingestion costs surge unexpectedly, delete or throttle the high-volume Flow Log subscription (`aws ec2 delete-flow-logs` / `az network watcher flow-log update --enabled false`) or switch `max-aggregation-interval` from `60s` to `600s` (`10 min`) and Traffic Analytics interval from `10m` to `60m`; (2) Retain Parquet archives offline for post-incident SQL analysis.'
      ],
      cliConfigs: [
        {
          title: 'Enable AWS VPC Flow Logs v5 (Parquet to S3) & Query Cross-AZ / NAT Egress Leaks',
          platform: 'AWS CLI v2 & Athena SQL (VPC Flow Logs v5)',
          code: `# 1. Create VPC Flow Log v5 in Parquet format with custom FinOps & NAT attribution fields
aws ec2 create-flow-logs \\
  --resource-type VPC --resource-ids "$VPC_ID" \\
  --traffic-type ALL \\
  --log-destination-type s3 --log-destination "$S3_FLOWLOG_BUCKET_ARN" \\
  --max-aggregation-interval 600 \\
  --destination-options FileFormat=parquet,HiveCompatiblePartitions=true,PerHourPartition=true \\
  --log-format '\${version} \${account-id} \${interface-id} \${srcaddr} \${dstaddr} \${pkt-srcaddr} \${pkt-dstaddr} \${srcport} \${dstport} \${protocol} \${packets} \${bytes} \${action} \${flow-direction} \${traffic-path} \${pkt-dst-aws-service} \${az-id}'

-- 2. Athena SQL: Quantify Cross-AZ Egress & S3 Traffic Leaking via NAT/IGW (traffic_path=2)
SELECT pkt_dst_aws_service, traffic_path, az_id,
       ROUND(SUM(bytes)/1073741824.0, 2) AS total_gb
FROM vpc_flow_logs_v5
WHERE action = 'ACCEPT'
GROUP BY pkt_dst_aws_service, traffic_path, az_id
ORDER BY total_gb DESC LIMIT 20;`
        },
        {
          title: 'Enable Azure VNet Flow Logs + Traffic Analytics & Query Top Talkers (Read-Only)',
          platform: 'Azure CLI 2.x & KQL (Log Analytics)',
          code: `# 1. Enable VNet Flow Logs (Version 2) with 60-minute Traffic Analytics
az network watcher flow-log create \\
  --name "VNET-FLOWLOG-HUB" --location "eastus" \\
  --vnet "$VNET_HUB_ID" --storage-account "$STORAGE_FLOW_ID" \\
  --format JSON --log-version 2 --retention 30 \\
  --traffic-analytics true --workspace "$LOG_ANALYTICS_WS_ID" --interval 60

// 2. Azure Log Analytics KQL: Identify Cross-Subnet / High-Byte Outbound Flows
NTANetAnalytics
| where SubType == "FlowLog" and FlowDirection_s == "O"
| summarize TotalGB = round(sum(BytesDestToSrc + BytesSrcToDest) / 1073741824.0, 2)
  by SrcIp, DestIp, DestPort, FlowStatus_s
| top 20 by TotalGB desc`
        }
      ],
      expected: 'Simulated evidence (offline lab model): Athena SQL on VPC Flow Logs v5 outputs `pkt_dst_aws_service: S3, traffic_path: 2, total_gb: 14,820.45`, immediately isolating a missing S3 Gateway Endpoint costing ~$667/month in NAT processing alone, while KQL `NTANetAnalytics` ranks top outbound byte pairs (`SrcIp -> DestIp`) and `FlowStatus_s: D` (Denied) drops cleanly.',
      comparisonTable: {
        title: 'AWS VPC Flow Logs v5 vs Azure VNet Flow Logs Observability Matrix',
        headers: ['Capability', 'AWS VPC Flow Logs (v5)', 'Azure VNet Flow Logs + Traffic Analytics', 'FinOps / Troubleshooting Impact'],
        rows: [
          ['Original Pod/Client IP (Post-NAT)', '`pkt-srcaddr` / `pkt-dstaddr` fields', 'Captures inner VM NIC & Private Endpoint flows', 'Reveals real talker behind NAT GW / NLB / EKS'],
          ['Path Attribution', '`traffic-path` (`1`..`8`) + `pkt-dst-aws-service`', 'Traffic Analytics topology + Public IP enrichment', 'Catches S3/Storage leaks bypassing Gateway/Private Endpoints'],
          ['Recommended Sink & Format', 'S3 Apache Parquet + Hive Hourly Partitions', 'Storage Account + Log Analytics (60m TA)', 'Minimizes logging overhead vs raw text CloudWatch'],
          ['Legacy Deprecation Watch', 'Keep v5 format (avoid default v2 only)', 'Migrate OFF NSG Flow Logs (retiring 2025–2027)', 'Future-proofs automated audit & anomaly pipelines']
        ]
      },
      troubleshooting: [
        {
          symptom: 'AWS Athena queries on Flow Logs show `NAT Gateway IP` as `srcaddr`, hiding which microservice EC2 instance actually caused a 20 TB egress spike.',
          causes: [
            'Flow Logs were configured with the default **Version 2** format (`srcaddr`/`dstaddr` only), which logs the translated NAT ENI address on public subnets.',
            'Flow Logs were enabled only on the NAT Gateway subnet rather than the private workload subnets/VPC.'
          ],
          resolution: [
            'Recreate the VPC Flow Log using **v5 custom format** including `${pkt-srcaddr}` and `${pkt-dstaddr}` at the VPC scope.',
            'Correlate `pkt-srcaddr` directly to EKS pod/EC2 workload owners in Athena.'
          ]
        },
        {
          symptom: 'Azure NSG Flow Logs fail to deploy on new subscriptions or miss traffic inside subnets lacking an NSG.',
          causes: [
            'Azure is retiring NSG Flow Logs (new creation disabled starting June 2025) and NSG Flow Logs cannot see traffic in subnets with zero NSGs attached.',
            'Storage Account Firewall blocks Microsoft Network Watcher trusted service access.'
          ],
          resolution: [
            'Deploy **Azure VNet Flow Logs** (`az network watcher flow-log create --vnet ...`) instead of NSG Flow Logs.',
            'Permit `AzureServices` / trusted Network Watcher access on the target Storage Account firewall.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why do AWS VPC Flow Logs v2 fail when investigating which private EC2 instance drove a huge NAT Gateway bill, and which v5 fields solve it?',
          a: 'Default v2 Flow Logs only record `${srcaddr}` and `${dstaddr}`—so on the NAT Gateway’s external ENI, `${srcaddr}` is the NAT Gateway IP itself, masking individual private instances. Adding v5 fields **`${pkt-srcaddr}`**, **`${pkt-dstaddr}`**, **`${traffic-path}`**, and **`${pkt-dst-aws-service}`** reveals the true initiating instance IP and exact egress path.',
          difficulty: 'Senior'
        },
        {
          q: 'Why did Microsoft introduce Azure VNet Flow Logs to replace NSG Flow Logs?',
          a: 'NSG Flow Logs only captured flows evaluated by an attached Network Security Group, leaving blind spots on un-protected subnets, ExpressRoute/VPN Gateways, and legacy Private Endpoints—and Microsoft scheduled NSG Flow Logs for retirement (2025–2027). VNet Flow Logs operate at the VNet/Subnet/NIC layer across all virtual network traffic uniformly.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Enable VPC Flow Logs v5 / VNet Flow Logs & Run FinOps Cross-AZ Audit',
        objectives: [
          'Configure Parquet-partitioned Flow Logs v5 (`pkt-*` + `traffic-path`) and VNet Flow Logs v2.',
          'Identify cross-AZ data transfer and NAT Gateway S3 leakage via SQL/KQL.'
        ],
        steps: [
          'Create an AWS VPC Flow Log v5 targeting S3 Parquet with Hive partitions (or verify the format string on a sandbox VPC).',
          'Simulate/verify an Athena query grouping `SUM(bytes)` by `traffic_path` and `az_id` to spot non-local AZ traffic.',
          'Audit Azure `az network watcher flow-log list` to ensure any legacy NSG Flow Logs are migrated to VNet Flow Logs.'
        ]
      },
      references: [
        {
          label: 'AWS VPC Flow Logs Records & v5 Custom Format Fields',
          url: 'https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs.html'
        },
        {
          label: 'Azure Virtual Network (VNet) Flow Logs Overview',
          url: 'https://learn.microsoft.com/en-us/azure/network-watcher/vnet-flow-logs-overview'
        },
        {
          label: 'Azure Network Watcher Traffic Analytics Guide',
          url: 'https://learn.microsoft.com/en-us/azure/network-watcher/traffic-analytics'
        }
      ]
    },
    2.5
  );

  // ===========================================================================
  // PART B: HPE ARUBA ENTERPRISE NETWORKING (8 Topics under `aruba`)
  // ===========================================================================
  const aruba = vendors.find(v => v.id === 'aruba');

  const arubaSwitchingCat = {
    id: 'aruba-switching',
    name: 'Aruba Switching (AOS-CX)',
    icon: '🔀',
    summary: 'Database-driven AOS-CX OS internals, NAE telemetry, VSX active-active core/aggregation vs VSF stacking, campus L2 resiliency, and Dynamic Segmentation (UBT).'
  };

  const arubaMonitoringCat = {
    id: 'aruba-monitoring',
    name: 'Monitoring & Management (Aruba Central & AirWave)',
    icon: '📊',
    summary: 'On-premises AirWave (SNMP/AMON/VisualRF) vs cloud-native HPE Aruba Networking Central (AIOps, Firmware Compliance, Live Troubleshooting & APIs).'
  };

  const arubaWirelessCat = {
    id: 'aruba-wireless',
    name: 'Aruba Wireless Architecture (AOS-8, AOS-10 & RF Design)',
    icon: '📡',
    summary: 'AOS-8 MCR/MC vs AOS-10 Cloud-Native architecture, Wi-Fi 6E/7 6 GHz RF engineering, 802.11k/r/v & AirMatch/ClientMatch, PEF/DPI/CPSec, and migration playbooks.'
  };

  const arubaClearpassCat = {
    id: 'aruba-clearpass',
    name: 'Aruba ClearPass Policy Manager (6.11 / 6.12)',
    icon: '🛡️',
    summary: 'Authentication vs Enforcement policy engine, Downloadable User Roles (DUR), Endpoint Profiling & OnGuard, 802.1X/MAB/EAP-TLS/RadSec/CoA, TACACS+, Guest, and Cisco ISE vs ClearPass.'
  };

  const subArubaVsxVsf = {
    id: 'vsx-vsf-resiliency',
    name: 'High Availability: VSX vs VSF',
    summary: 'Active-active dual control plane VSX architecture (ISL, Keepalive, Active Gateway, MC-LAG) vs single control plane VSF stacking and Cisco vPC/StackWise comparison.'
  };

  const subArubaEvpnVxlan = {
    id: 'aos-cx-evpn-vxlan',
    name: 'AOS-CX Campus & DC EVPN-VXLAN Fabric',
    summary: 'AOS-CX 8325/8360/6300 EVPN-VXLAN underlay OSPF/eBGP, Type-2/3/5 BGP EVPN routes, Anycast Active Gateway, and Symmetric IRB.'
  };

  const subArubaCentral = {
    id: 'central-vs-airwave',
    name: 'Aruba Central vs AirWave Operations',
    summary: 'Telemetry protocols, VisualRF vs Central Floorplans, AIOps anomaly detection, firmware lifecycle, and live packet capture.'
  };

  const subArubaAos10 = {
    id: 'aos8-vs-aos10-central',
    name: 'AOS-8 vs AOS-10 & Control Plane Evolution',
    summary: 'Mobility Conductor / Controller hierarchy (AOS-8) vs Aruba Central cloud-native distributed APs and Gateways (AOS-10).'
  };

  const subArubaRoaming = {
    id: 'roaming-rrm',
    name: 'Client Roaming & Dynamic RF (AirMatch / ClientMatch)',
    summary: '802.11k, 802.11r, 802.11v fast roaming mechanics, ClientMatch band/sticky-client steering, and AirMatch vs legacy ARM.'
  };

  const subArubaCppmDot1x = {
    id: 'clearpass-dot1x-radsec-tacacs',
    name: '802.1X, RadSec, CoA, TACACS+ & Guest',
    summary: '802.1X/MAB/EAP-TLS workflows, encrypted RadSec (TCP 2083), RADIUS CoA (UDP 3799), TACACS+ device admin, and ClearPass Guest L3 Captive Portal.'
  };

  const subArubaCppmPolicy = {
    id: 'clearpass-policy-engine',
    name: 'Policy Engine, Enforcement & Device Profiling',
    summary: 'Service evaluation pipeline, Authentication vs Enforcement Policies/Profiles (DURs), and passive/active device profiling.'
  };

  // ---------------------------------------------------------------------------
  // 13. aruba-cx-vsx-upgrade-splitbrain
  // ---------------------------------------------------------------------------
  addTopic(
    aruba,
    arubaSwitchingCat,
    subArubaVsxVsf,
    {
      id: 'aruba-cx-vsx-upgrade-splitbrain',
      title: 'AOS-CX VSX Live Upgrade Sequencing, `vsx-sync`, ISL Link-Up Delay, Keepalive UDP/7678 & Active Gateway',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Execute zero-impact VSX live upgrades (`vsx update-software`) while preventing dual-active split-brain via out-of-band UDP/7678 Keepalive, ISL linkup-delay, and synchronized Active Gateway.',
      tags: ['Aruba', 'AOS-CX', 'VSX', 'Live Upgrade', 'Split-Brain', 'UDP 7678', 'vsx-sync', 'Active Gateway'],
      overview: 'Aruba Virtual Switching Extension (VSX) maintains two completely independent control planes (`Primary` and `Secondary`) synchronized via OVSDB (`vsx-sync`) across a Layer 2 Inter-Switch Link (ISL) and monitored by an out-of-band UDP/7678 **Keepalive** link. That dual-control-plane isolation enables genuine **hitless Live Upgrades (`vsx update-software`)** and active-active **Active Gateway** L3 forwarding—yet misconfiguring `linkup-delay`, running Keepalive across the ISL instead of an independent path, or omitting `vsx-sync` classes introduces split-brain outages.',
      keyConcepts: [
        {
          term: 'VSX Split-Brain Prevention (ISL vs Keepalive UDP/7678)',
          detail: 'If the **ISL** goes down while **Keepalive (UDP/7678)** remains UP, the **Secondary** peer realizes the Primary is alive (`Keepalive=UP`) and **administratively disables all its VSX MC-LAGs** to prevent duplicate MAC/IP forwarding (the Primary stays active). If Keepalive ALSO drops before or with the ISL, NEITHER peer can verify the other’s state—resulting in **Dual-Active Split-Brain**!'
        },
        {
          term: 'VSX Live Upgrade (`vsx update-software`) Sequence',
          detail: 'Initiating `vsx update-software` from the Primary automatically upgrades the **Secondary** first (draining MC-LAGs gracefully via LACP, rebooting Secondary onto the new AOS-CX image, waiting for ISL + `linkup-delay` + routing convergence), verifies `vsx-sync` & `Peer Sync`, and then upgrades the **Primary** cleanly while traffic stays pinned on Secondary.'
        },
        {
          term: 'ISL `linkup-delay` (Hold-Down Timer on Reboot)',
          detail: 'When a VSX switch reboots during a software upgrade or power recovery, its physical ports come UP seconds before OSPF/BGP neighbors converge and MAC/ARP tables re-sync over the ISL. `linkup-delay` (default `180` seconds, tunable `0–1800s`) keeps VSX MC-LAG downlinks down until the control plane and routing tables stabilize—preventing transient blackholing.'
        },
        {
          term: '`vsx-sync` Selective Classes & Active Gateway Synchronization',
          detail: '`vsx-sync` mirrors OVSDB configuration classes (`vlans`, `stp-global`, `mclag-interfaces`, `bgp`, `ospf`, `active-gateways`, `loop-protect`) from Primary to Secondary. Crucially, `active-gateway ip <gw> mac <vmac>` syncs the identical anycast virtual MAC/IP across both SVIs so every downstream host receives local zero-hop L3 routing without VRRP preemption.'
        }
      ],
      architectureDetails: [
        'Keepalive Path Independence Rule: NEVER route VSX Keepalive (`UDP/7678`) across the ISL or across a downstream access switch connected to the same VSX pair! Terminate Keepalive on dedicated `mgmt` VRF ports (or a dedicated point-to-point L3 `/30` management/out-of-band link) so a physical ISL fiber cut never severs Keepalive simultaneously.',
        'Orphan Port Risk During Split-Brain Recovery: Single-homed servers/firewalls attached to ONLY the Secondary VSX switch (orphan ports—not MC-LAGs) stay UP when the Secondary shuts down VSX MC-LAGs on ISL loss, yet become unreachable from the Primary side if L2 VLANs only spanned the failed ISL. Dual-home all critical infrastructure via VSX LAG (`lag <id> multi-chassis`).',
        'Preconditions Before Executing `vsx update-software`: Verify `show vsx status` reports `ISL State: In-Sync`, `Keepalive State: Keepalive-Established`, and `Config Sync: In-Sync`; confirm at least two healthy LACP links inside the ISL LAG; confirm zero single-homed critical uplinks (`show lacp interfaces multi-chassis`); save a named checkpoint (`checkpoint PRE_VSX_UPGRADE`) on BOTH Primary and Secondary; and verify the target AOS-CX `.swi` image meets VSX ISSU/Live-Upgrade version compatibility matrix.',
        'Operational Risk Warning: Running `vsx update-software` when `Keepalive State` is `Init` or `Failed`, or modifying `active-gateway mac` / `system-mac` during production hours, triggers immediate split-brain risk or L2/ARP flooding across the entire campus/DC core.',
        'Deterministic Rollback Procedure: (1) If the Secondary reboots during Live Upgrade and fails to rejoin `ISL In-Sync` or triggers routing errors, abort the automated upgrade before Primary reloads (AOS-CX halts progression automatically if Secondary health checks fail); (2) Re-boot Secondary back to its alternate flash bank (`boot system secondary` / `primary`) to match Primary’s version; (3) For configuration drift, execute `checkpoint rollback PRE_VSX_UPGRADE` on both peers and verify `show vsx status`.'
      ],
      cliConfigs: [
        {
          title: 'Harden VSX Keepalive (UDP/7678), `linkup-delay`, `vsx-sync` & Active Gateway',
          platform: 'AOS-CX 10.14 / 10.15 (VSX Primary Core)',
          code: `vsx
  system-mac 02:01:00:00:01:00
  inter-switch-link lag 256
  role primary
  keepalive peer 192.168.254.2 source 192.168.254.1 vrf keepalive udp-port 7678
  linkup-delay-timer 180
  vsx-sync active-gateways bgp ospf mclag-interfaces stp-global vlans loop-protect
exit

! Synchronized Active Gateway on SVI (auto-synced to Secondary via vsx-sync)
interface vlan 100
  ip address 10.100.0.2/24
  active-gateway ip 10.100.0.1
  active-gateway mac 02:02:00:00:01:00
  vsx-sync active-gateways
exit`
        },
        {
          title: 'VSX Pre-Flight Health Audit & Live Software Upgrade Verification (Read-Only + Exec)',
          platform: 'AOS-CX 10.14 / 10.15 CLI',
          code: `! 1. Pre-flight check on BOTH Primary and Secondary before upgrade
show vsx status
show vsx config-consistency
show vsx brief
show lacp interfaces multi-chassis

! 2. Save independent checkpoints on Primary and Secondary before Live Upgrade
checkpoint PRE_UPGRADE_10_15

! 3. Execute automated VSX Live Upgrade (upgrades Secondary first, validates sync, then Primary)
! vsx update-software tftp://10.10.50.10/AOS-CX_8325_10.15.1000.swi primary`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show vsx status` reports `ISL State: In-Sync`, `Keepalive State: Keepalive-Established`, `Config Sync Status: In-Sync`, and `Software Upgrade Status: Idle`. `show vsx config-consistency` shows zero mismatches across VLANs, STP, and `active-gateway`, while `show lacp interfaces multi-chassis` confirms active-active forwarding across both chassis.',
      comparisonTable: {
        title: 'VSX Failure Scenarios & Split-Brain Behavior Matrix',
        headers: ['Failure Event', 'Primary VSX Action', 'Secondary VSX Action', 'Traffic Impact'],
        rows: [
          ['ISL Down + Keepalive UP', 'Remains Active; keeps all MC-LAGs UP', 'Detects Primary alive -> shuts down ALL VSX MC-LAGs', 'Zero split-brain; orphan ports on Secondary isolated'],
          ['Keepalive Down + ISL UP', 'Remains Active; raises Keepalive alarm', 'Remains Active (syncs via ISL); raises Keepalive alarm', 'Zero drop, BUT next ISL failure causes split-brain!'],
          ['ISL Down AND Keepalive Down', 'Stays Active (`Split-Brain`)', 'Stays Active (`Split-Brain`)', 'Severe dual-active MAC/IP conflict & asymmetric drops'],
          ['VSX Live Upgrade (`Secondary` reload)', 'Carries 100% traffic cleanly', 'Reboots, waits `linkup-delay 180s` for BGP/MAC sync', 'Sub-second LACP drain; near-zero packet loss']
        ]
      },
      troubleshooting: [
        {
          symptom: 'After replacing a fiber patch on the ISL, downstream access switches lose 50% of traffic for 3 minutes or fail to recover immediately.',
          causes: [
            '`linkup-delay-timer` (`180s`) is actively holding down VSX MC-LAGs on the recovering peer until OSPF/BGP/MAC synchronization finishes.',
            'Or `vsx-sync` failed due to `show vsx config-consistency` VLAN mismatch on one MC-LAG interface.'
          ],
          resolution: [
            'Check `show vsx status` (`Linkup Delay Timer: Running`)—wait for `180s` timer expiration rather than forcing interfaces UP prematurely.',
            'Inspect `show vsx config-consistency` and resolve any missing VLAN or STP mismatch on MC-LAG ports.'
          ]
        },
        {
          symptom: 'Executing `vsx update-software` aborts cleanly before touching the Primary switch.',
          causes: [
            '`Keepalive State` was NOT `Keepalive-Established` (UDP/7678 blocked by VRF/ACL or wrong source IP), causing VSX safety guard to refuse Live Upgrade.',
            'Or `show vsx config-consistency` reported critical OVSDB mismatch or single-ISL redundancy warning.'
          ],
          resolution: [
            'Ping the Keepalive peer inside its dedicated VRF (`ping 192.168.254.2 vrf keepalive`) and ensure UDP/7678 is permitted.',
            'Fix `vsx config-consistency` errors and verify dual ISL LAG members are `Up` before re-running.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Walk through the exact control-plane behavior in Aruba VSX if the ISL drops FIRST while Keepalive (UDP/7678) stays UP, vs if Keepalive drops FIRST and then the ISL drops.',
          a: 'If **ISL drops while Keepalive stays UP**, the Secondary receives Keepalive packets from Primary, knows Primary is healthy, and immediately **shuts down all its VSX MC-LAG ports** to prevent split-brain. Conversely, if **Keepalive drops first** (leaving an unmonitored blind spot) and **then the ISL drops**, NEITHER peer can hear the other—causing **both to stay active (dual-active split-brain)** with duplicate Active Gateway MACs.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does VSX configure a `linkup-delay-timer` (default 180s) during `vsx update-software` and chassis recovery?',
          a: 'Upon reboot, physical MC-LAG interfaces come UP faster than dynamic routing (`OSPF`/`BGP`) adjacencies and ISL L2 MAC/ARP synchronization complete. Without `linkup-delay`, downstream access switches would immediately hash 50% of traffic onto the newly booted VSX switch before it learned upstream routes—blackholing packets. Holding MC-LAGs down for 180s ensures full control-plane convergence before forwarding.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Pre-Flight VSX Live Upgrade Audit & Split-Brain Simulation Check',
        objectives: [
          'Validate `vsx-sync`, `Keepalive` dedicated VRF isolation, and `active-gateway` parity.',
          'Rehearse `show vsx config-consistency` and dual-bank boot rollback steps.'
        ],
        steps: [
          'Inspect `show vsx status` and `show vsx config-consistency` on a lab VSX pair (or AOS-CX OVA pair).',
          'Confirm Keepalive runs in a dedicated `vrf keepalive` or `mgmt` interface rather than across the ISL VLAN.',
          'Save named checkpoints (`checkpoint PRE_UPGRADE`) on both switches and document exact `boot system` alternate-image recovery steps.'
        ]
      },
      references: [
        {
          label: 'Aruba AOS-CX 10.14 Virtual Switching Extension (VSX) Guide',
          url: 'https://arubanetworking.hpe.com/techdocs/AOS-CX/10.14/PDF/vsx.pdf'
        },
        {
          label: 'Aruba AOS-CX 10.13 VSX Architecture & Live Upgrade Reference',
          url: 'https://arubanetworking.hpe.com/techdocs/AOS-CX/10.13/PDF/vsx.pdf'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 14. aruba-cx-vsf-stack-failover
  // ---------------------------------------------------------------------------
  addTopic(
    aruba,
    arubaSwitchingCat,
    subArubaVsxVsf,
    {
      id: 'aruba-cx-vsf-stack-failover',
      title: 'AOS-CX VSF 6200/6300 MAD Split Detection, Ring vs Chain Cabling, Auto-Stacking & Member RMA Provisioning',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Build fault-tolerant AOS-CX 6200/6300 VSF access stacks using physical Ring cabling, LACP/Mgmt Multi-Active Detection (MAD), Auto-Stacking, and zero-error Member RMA swaps.',
      tags: ['Aruba', 'AOS-CX', 'VSF', '6200', '6300', 'MAD', 'Split Detection', 'RMA'],
      overview: 'Aruba **Virtual Switching Framework (VSF)** virtualizes up to **8 Aruba CX 6200** or **10 Aruba CX 6300** access switches into a **single unified control plane** (`Conductor`, `Standby`, and `Members`) managed through one IP and one OVSDB database. Because a VSF stack shares a single brain, cabling stacks as a **Chain** instead of a closed **Ring**, omitting **Multi-Active Detection (MAD)** split protection, or mishandling **Member RMA** provisioning triggers total closet blackholes or duplicate-IP stack splits.',
      keyConcepts: [
        {
          term: 'Conductor / Standby / Member Roles & Single Control Plane',
          detail: 'VSF elects one **Conductor** (active control/management plane) and one **Standby** (hot-standby state sync ready for hitless switchover on Conductor failure). Unlike VSX, software upgrades reboot the entire stack together (unless enhanced VSF ISSU/fast-boot conditions apply on specific models) and VSF is strictly for access closets (6200/6300), NEVER core/DC.'
        },
        {
          term: 'Ring Topology vs Daisy-Chain Cabling',
          detail: 'Always close the VSF loop physically (`M1 -> M2 -> M3 -> M1` using dedicated 10G/25G/50G SFP+/SFP28/SFP56 VSF ports). In a **Daisy-Chain** (`M1 -> M2 -> M3`), a single VSF optic failure or reboot of `M2` slices the stack into two isolated segments—creating a **Split Stack** outage!'
        },
        {
          term: 'VSF Split Detection (MAD: Management vs VLAN/LACP)',
          detail: 'If two VSF links break simultaneously, the stack splits into two isolated fragments each believing it is the Conductor (`Dual-Active Split`). Configuring **MAD** (`vsf split-detect mgmt` via OOB management switch OR `vsf split-detect vlan <id>`—Wait: AOS-CX 6200/6300 supports **`vsf split-detect mgmt`** via OOB management port!) allows the fragment NOT holding the original Conductor (or smaller fragment) to detect the split and **disable all data ports** (`vsf-split` state) to prevent L2/L3 chaos.'
        },
        {
          term: 'Auto-Stacking vs Pre-Provisioned Member RMA Swap',
          detail: 'AOS-CX **Auto-Stacking** (`vsf auto-stack` via ZTP / Aruba Central or CLI) automatically discovers ring neighbors, numbers members, and builds VSF links out of the box. During a **Member RMA**, however, the replacement switch MUST run compatible AOS-CX software (or enable `vsf secondary-member` auto-sync) and match the exact `type <J-number>` and new `mac-address` (or clear old MAC binding) so it boots cleanly as Member `X` instead of creating a phantom unjoined Member `X+1`!'
        }
      ],
      architectureDetails: [
        'Dual-Uplink Distribution Across Conductor & Standby: Connect Member 1 (`Conductor`) uplink 1 and Member 2 (`Standby`) uplink 2 into a single dual-homed LACP LAG (`lag 1`) toward the upstream VSX aggregation pair! Never terminate both uplinks on Member 1 alone—and configure `vsf split-detect mgmt` across separate OOB ports on Conductor & Standby.',
        'VSF Link Bandwidth Symmetry & Port Selection: On CX 6300M/6300F, use the highest-speed dedicated rear/front SFP28/SFP56 ports (e.g., `1/1/49`–`1/1/52` or `1/1/25`–`1/1/28`) bundled into 2-port VSF links (`vsf link 1` / `vsf link 2`) where possible. Mixing 1G copper or mismatched optic speeds on VSF links causes east-west closet oversubscription.',
        'Preconditions Before Replacing a Failed VSF Member (RMA): Record `show vsf` and `show vsf detail` (noting exact member ID, product `SKU`, current `AOS-CX` version, and VSF port IDs); pre-stage the RMA switch standalone to match the stack’s exact AOS-CX software version (prevents software mismatch rejection); verify `vsf member <id>` SKU parity; and schedule a brief access change window.',
        'Operational Risk Warning: Plugging a factory-default or pre-configured standalone switch carrying a conflicting `vsf member 1` identity or mismatched AOS-CX major version directly into a live VSF ring causes VSF link rejection (`Version Mismatch` / `Type Mismatch`) or accidental Conductor preemption if priority values (`255`) clash.',
        'Deterministic Rollback Procedure: (1) Save `checkpoint PRE_VSF_RMA` before editing `vsf member` MAC bindings; (2) If the RMA unit fails to join cleanly (`show vsf` shows `Not Present` or `Version Mismatch`), unplug the RMA VSF links immediately—leaving the remaining Ring intact (`Chain` mode temporarily!) while updating the RMA unit’s firmware offline via console/mgmt before reinserting it into the ring.'
      ],
      cliConfigs: [
        {
          title: 'Provision AOS-CX 6300 VSF Ring, Conductor/Standby Priority & Management MAD',
          platform: 'AOS-CX 10.14 / 10.15 (CX 6300 VSF Stack)',
          code: `! 1. Define Member 1 (Conductor) & Member 2 (Standby) priority and VSF links (Ring)
vsf member 1
  type JL663A
  link 1 1/1/25
  link 2 1/1/26
exit
vsf secondary-member 2
! Configure Member 2 VSF Ring links from Conductor
vsf member 2
  type JL663A
  mac-address 88:3a:30:11:22:02
  link 1 2/1/25
  link 2 2/1/26
exit

! 2. Enable VSF Management Split Detection (MAD) over OOB mgmt interfaces
vsf split-detect mgmt

! 3. Update Member 3 MAC address cleanly during Hardware RMA replacement
! vsf member 3 mac-address 88:3a:30:99:88:77`
        },
        {
          title: 'Inspect VSF Topology (Ring vs Chain), MAD Status & Member Versions (Read-Only)',
          platform: 'AOS-CX 10.14 / 10.15 CLI',
          code: `! Verify stack topology (must read Ring, NOT Chain), Conductor/Standby roles & MAD status
show vsf
show vsf detail
show vsf topology
show vsf link detail

! Confirm all VSF members run identical AOS-CX version before RMA or upgrade
show version`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show vsf` reports `Topology: Ring`, `Split Detection: Enabled (Mgmt)`, Member `1` (`Conductor`), Member `2` (`Standby`), and Member `3` (`Member`) all in state `Active` with `Status: Up` across both VSF Link 1 and Link 2. Removing one VSF patch triggers `Topology: Chain` alert without dropping user traffic or causing split-brain.',
      comparisonTable: {
        title: 'AOS-CX VSF Stacking vs VSX Architecture Comparison',
        headers: ['Attribute', 'VSF (6200 / 6300 Access)', 'VSX (6400 / 83xx / 9300 Core/DC)', 'Operational Consequence'],
        rows: [
          ['Control Plane Model', 'Single control plane (`Conductor` + `Standby`)', 'Dual independent control planes synced via `vsx-sync`', 'VSF reboots together on major upgrades; VSX supports Live Upgrade'],
          ['Max Members', '8 (6200) / 10 (6300)', 'Strict Pair (2 switches)', 'VSF scales high-density wiring closets'],
          ['Inter-Switch Cabling', 'Closed physical Ring across VSF SFP28/56 ports', 'Dedicated LACP LAG ISL + out-of-band UDP/7678 Keepalive', 'Broken VSF chain splits stack; VSX ISL+Keepalive prevents dual-active'],
          ['Split-Brain Protection', '`vsf split-detect mgmt` (MAD shuts down fragment)', 'Secondary shuts down MC-LAGs if ISL drops & Keepalive UP', 'Both require out-of-band verification paths']
        ]
      },
      troubleshooting: [
        {
          symptom: 'One floor’s PoE phones and APs disappear immediately after a VSF link fiber alert, while `show vsf` shows two fragments or `Split Stack`.',
          causes: [
            'Stack was cabled as a **Chain** instead of a closed **Ring** (or lost two ring links), severing Member 3 from Conductor Member 1.',
            'MAD (`vsf split-detect mgmt`) detected the split and disabled data ports on the secondary fragment cleanly—wait: if MAD was NOT configured, both fragments stayed active causing duplicate gateway IP conflicts!'
          ],
          resolution: [
            'Inspect `show vsf topology` and `show vsf link detail` to locate the failed VSF optic/DAC.',
            'Restore the physical Ring fiber/DAC and confirm `vsf split-detect mgmt` is enabled across Conductor and Standby OOB ports.'
          ]
        },
        {
          symptom: 'Newly installed RMA replacement switch powers on in the closet, yet `show vsf` shows `Not Present` or `Version Mismatch` for Member 3.',
          causes: [
            'Replacement switch shipped with an older/newer AOS-CX version incompatible with the running stack, or had a previous startup configuration instead of clean factory state.',
            'Or `vsf member 3 mac-address` still holds the old failed chassis MAC address (or different SKU `type` JL-number).'
          ],
          resolution: [
            'Verify exact SKU (`type`) and update `vsf member 3 mac-address <new-mac>` (or remove strict MAC binding if using auto-join) after flashing matching AOS-CX firmware offline.',
            'Execute `erase startup-config` (`zeroconfig`) on the standalone RMA unit before reconnecting VSF ports.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why is cabling an AOS-CX 6300 VSF stack as a daisy-chain (`M1-M2-M3`) operationally unacceptable in production?',
          a: 'In a daisy-chain, losing a single VSF transceiver or rebooting/replacing middle switch `M2` isolates `M3` completely from the Conductor (`M1`). With `vsf split-detect mgmt` enabled, `M3` shuts down all user ports; without MAD, `M3` becomes a split-brain rogue switch with duplicate SVIs/IPs. Closing the physical **Ring** (`M3 -> M1`) lets the stack survive any single link or member failure seamlessly.',
          difficulty: 'Senior'
        },
        {
          q: 'What are the exact pre-checks before physically inserting an RMA replacement switch into a running AOS-CX VSF stack?',
          a: 'Verify three things offline before cabling VSF ports: (1) exact hardware SKU (`JL` part number) matches the existing `vsf member <id> type`; (2) flash the RMA switch standalone to the exact same AOS-CX software version running on the Conductor; and (3) ensure a factory-clean `erase startup-config` state and update `vsf member <id> mac-address` on the Conductor.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: VSF Ring Validation, Management MAD & Member RMA Pre-Check',
        objectives: [
          'Verify Ring vs Chain status via `show vsf topology` and `show vsf detail`.',
          'Document exact RMA MAC update and standalone firmware-matching procedure.'
        ],
        steps: [
          'Review `show vsf` and `show vsf link detail` on a 3-member CX 6300 lab stack (or AOS-CX simulator).',
          'Configure `vsf split-detect mgmt` and verify OOB management reachability from both Conductor and Standby.',
          'Simulate unplugging VSF Link 2 between Member 3 and Member 1: confirm `Topology` shifts to `Chain` with zero data loss, then reconnect to restore `Ring`.'
        ]
      },
      references: [
        {
          label: 'Aruba AOS-CX 10.13 Virtual Switching Framework (VSF) Guide',
          url: 'https://arubanetworking.hpe.com/techdocs/AOS-CX/10.13/PDF/vsf.pdf'
        },
        {
          label: 'Aruba Central Managing AOS-CX VSF Stacks in UI Groups',
          url: 'https://arubanetworking.hpe.com/techdocs/central/latest/content/nms/aos-cx/sw-stk-cx/sw-stk-cx-ui.htm'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 15. aruba-cx-evpn-vxlan-campus
  // ---------------------------------------------------------------------------
  addTopic(
    aruba,
    arubaSwitchingCat,
    subArubaEvpnVxlan,
    {
      id: 'aruba-cx-evpn-vxlan-campus',
      title: 'AOS-CX 8325/8360 EVPN-VXLAN Underlay OSPF, BGP EVPN L2VNI/L3VNI Anycast Gateway & Symmetric IRB',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Build scalable AOS-CX EVPN-VXLAN campus/DC fabrics pairing OSPF/eBGP underlays, VSX Anycast VTEPs, Type-2/3/5 BGP EVPN routes, L3VNI Symmetric IRB, and Active Gateway SVIs.',
      tags: ['Aruba', 'AOS-CX', 'EVPN', 'VXLAN', 'Symmetric IRB', 'L2VNI', 'L3VNI', 'Active Gateway', '8325'],
      overview: 'Modern HPE Aruba campus cores and data centers (CX 8325, 8360, 9300, 6300) replace spanning-tree L2 trunks with **BGP EVPN + VXLAN overlays** (RFC 7432 / RFC 8365). An underlay IGP (OSPF Area 0 or eBGP) provides pure ECMP reachability between VTEP loopbacks; MP-BGP (`l2vpn evpn`) distributes MAC/IP **Type-2**, BUM **Type-3**, and L3 prefix **Type-5** routes; and **Symmetric IRB** (`L2VNI` + `L3VNI` per tenant VRF) paired with **Active Gateway** anycast SVIs enables seamless workload mobility across the entire campus or DC.',
      keyConcepts: [
        {
          term: 'Underlay OSPF + Loopback VTEP & VSX Anycast VTEP IP',
          detail: 'In AOS-CX, `interface vxlan 1` terminates tunnels on a dedicated `/32` Loopback (`source ip 10.255.1.1`) advertised into OSPF Area 0 (`ip ospf network point-to-point` on P2P underlay links for fast SPF without DR/BDR!). On a **VSX pair** acting as dual-homed leaf/border VTEPs, BOTH VSX peers share the exact same **Virtual-IP (`virtual-ip 10.255.1.100`)** on `interface vxlan 1` so remote leaves see one logical VTEP!'
        },
        {
          term: 'BGP EVPN Route Types (Type-2, Type-3 & Type-5)',
          detail: '**Type-2 (MAC/IP Advertisement)** carries learned endpoint MAC + optional `/32` IP + `L2VNI` + `L3VNI` labels. **Type-3 (Inclusive Multicast Ethernet Tag)** builds ingress replication flood trees per `L2VNI` for ARP/BUM traffic (eliminating PIM multicast underlay!). **Type-5 (IP Prefix)** advertises entire external/summary subnets inside an `L3VNI` VRF cleanly without needing host MACs.'
        },
        {
          term: 'Symmetric IRB (`L2VNI` + `L3VNI`) vs Asymmetric IRB',
          detail: 'With **Asymmetric IRB**, every leaf switch must hold EVERY VLAN across the entire fabric (scaling poorly). With **Symmetric IRB**, ingress leaf routes from source `VLAN-10 (L2VNI 10010)` into the shared **Tenant VRF (`L3VNI 50001`)**, encapsulates across VXLAN using `L3VNI 50001`, and egress leaf routes out into destination `VLAN-20 (L2VNI 10020)`—only leaves hosting VLAN 10 or VLAN 20 need those L2VNIs!'
        },
        {
          term: 'Distributed Active Gateway & ARP Suppression',
          detail: 'Every VTEP leaf hosts the exact same `active-gateway ip` and `active-gateway mac` (`02:02:00:00:00:01`) on every SVI, providing local first-hop routing with zero hairpins. Enabling **`arp-suppression`** on `evpn` VLANs allows local leaves to proxy-reply to ARP requests directly from Type-2 MAC/IP tables instead of flooding broadcasts across VXLAN.'
        }
      ],
      architectureDetails: [
        'Underlay Jumbo MTU Mandate (>=9000 Bytes): VXLAN adds 50 bytes (Ethernet + IP + UDP/4789 + VXLAN header; 54 bytes if inner 802.1Q tag is preserved) on top of 1500-byte frames. Every physical underlay spine-leaf link, LACP port, and `system interface-mtu` MUST be configured to `9198` (or `>=1600`, standard `9000+` jumbo) alongside `ip mtu 9198` on underlay L3 interfaces—otherwise oversized packets silently drop!',
        'VSX VTEP Loopback + Keep-Alive/ISL Routing Trap: In a VSX VTEP pair sharing `virtual-ip` `10.255.1.100`, if one VSX peer loses ALL its spine uplinks while ISL remains UP, remote spines still send VXLAN traffic to `10.255.1.100` (reaching the healthy VSX peer), which must cross the ISL to reach single-homed hosts—OR if the ISL carries `L3` transit (`underlay`), the isolated peer forwards out via its healthy VSX partner across a dedicated `L3 ISL SVI`!',
        'Preconditions Before Deploying EVPN-VXLAN Changes: Verify physical underlay OSPF/BGP ECMP stability (`show ip ospf neighbors` Full, `ip mtu 9198` confirmed via `ping <remote-vtep-lo> size 8900 df-bit`); ensure unique `Route Distinguisher (RD)` per VTEP (`rd auto` or `<loopback-ip>:<vlan>`) and matching `Route Target (RT)` imports across leaves (`route-target both 65100:10010`); and validate BGP Route Reflector `send-community extended` on BOTH Spines.',
        'Operational Risk Warning: Forgetting `send-community extended` on a BGP Spine Route Reflector strips EVPN extended communities (Encapsulation Type VXLAN + Router MAC + RTs)—causing routes to appear in `show bgp l2vpn evpn` yet NEVER install into VXLAN/MAC/VRF forwarding tables; similarly, mismatched `L3VNI` numbers across leaves silently blackhole routed inter-VLAN traffic.',
        'Deterministic Rollback Procedure: (1) Always stage EVPN-VXLAN per-VNI (`vlan <id> -> vni <id>`) on non-production test VRFs first and capture `checkpoint PRE_EVPN_CUTOVER`; (2) If inter-VTEP L2 or Symmetric IRB L3 forwarding breaks after editing VNI/RT/BGP policies, execute `checkpoint rollback PRE_EVPN_CUTOVER` or detach the new `vni` mapping under `interface vxlan 1` (`no vni <id>`) and confirm `show evpn evi` & `show interface vxlan 1` return to baseline.'
      ],
      cliConfigs: [
        {
          title: 'AOS-CX 8325/8360 EVPN-VXLAN Symmetric IRB: Underlay OSPF, BGP EVPN, L2VNI/L3VNI & Active Gateway',
          platform: 'AOS-CX 10.14 / 10.15 (Leaf / Border VTEP)',
          code: `! 1. Jumbo MTU Underlay OSPF & Loopback VTEP Source
interface loopback 0
  ip address 10.255.0.11/32
  ip ospf 1 area 0.0.0.0
exit
interface 1/1/49
  mtu 9198
  ip mtu 9198
  ip address 10.254.1.1/31
  ip ospf 1 area 0.0.0.0
  ip ospf network point-to-point
exit

! 2. Tenant VRF with L3VNI (Symmetric IRB) & Distributed Active Gateway SVI
vrf TENANT-CORP
  vni 50001
  address-family ipv4 unicast
    route-target export 65100:50001 evpn
    route-target import 65100:50001 evpn
exit
interface vlan 110
  vrf attach TENANT-CORP
  ip address 10.110.0.2/24
  active-gateway ip 10.110.0.1
  active-gateway mac 02:02:00:00:01:00
exit

! 3. EVPN L2VNI + VXLAN Tunnel Interface + MP-BGP EVPN Neighbor (Extended Communities!)
evpn
  vlan 110
    rd auto
    route-target export 65100:10110
    route-target import 65100:10110
    arp-suppression
exit
interface vxlan 1
  source ip 10.255.0.11
  no shutdown
  vni 10110
    vlan 110
  vni 50001
    vrf TENANT-CORP
    routing
exit
router bgp 65100
  neighbor 10.255.0.1 remote-as 65100
  neighbor 10.255.0.1 update-source loopback 0
  address-family l2vpn evpn
    neighbor 10.255.0.1 activate
    neighbor 10.255.0.1 send-community extended`
        },
        {
          title: 'EVPN-VXLAN Control-Plane & Data-Plane Verification CLI (Read-Only)',
          platform: 'AOS-CX 10.14 / 10.15 Diagnostics',
          code: `! 1. Verify BGP EVPN peers and Type-2 (MAC/IP), Type-3 (IMET) & Type-5 (IP Prefix) routes
show bgp l2vpn evpn summary
show bgp l2vpn evpn
show evpn mac-ip
show evpn evi

! 2. Verify VXLAN tunnel operational status, VTEP peers, L2VNI & L3VNI mappings
show interface vxlan 1
show vxlan tunnel-table
show arp-suppression cache`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show bgp l2vpn evpn summary` confirms `Established` peering to Spine Route Reflectors. `show interface vxlan 1` lists `VTEP Source: 10.255.0.11`, `vni 10110 -> VLAN 110` (`Operational`), and `vni 50001 -> VRF TENANT-CORP (routing)`. `show evpn mac-ip` populates remote host Type-2 MAC/IP bindings with Router MAC extended communities for Symmetric IRB.',
      comparisonTable: {
        title: 'BGP EVPN Route Types & IRB Forwarding Behavior on AOS-CX',
        headers: ['EVPN Route / Mode', 'Control-Plane Payload', 'Data-Plane Purpose', 'Common Failure Trap'],
        rows: [
          ['Route Type-2 (MAC/IP)', 'MAC + optional Host `/32` IP + L2VNI/L3VNI', 'Unicast L2 switching & host L3 Symmetric IRB', 'Missing `send-community extended` drops Router MAC'],
          ['Route Type-3 (IMET)', 'VTEP IP + L2VNI', 'Builds Head-End Replication flood list for BUM', 'VLAN/VNI mismatch prevents Type-3 tunnel setup'],
          ['Route Type-5 (IP Prefix)', 'Subnet Prefix (e.g. `10.110.0.0/24`) + L3VNI', 'External / VRF-level L3 routing across Border Leaf', 'Forgetting `redistribute connected` / `route-target` on VRF'],
          ['Symmetric vs Asymmetric IRB', 'Routes via shared `L3VNI` (`vrf` VNI)', 'Leaves only need local VLANs (scalable campus/DC)', 'Mismatched `L3VNI` ID across leaves blackholes routed traffic']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Hosts on Leaf-1 (`VLAN 110`) can ping their local `active-gateway`, and `show bgp l2vpn evpn` receives Type-2 routes from Leaf-2 (`VLAN 120`), yet routed traffic across VXLAN drops.',
          causes: [
            'BGP EVPN peering lacks `send-community extended` (either on Leaf or Spine Route Reflector), stripping the EVPN Router MAC & Encapsulation extended communities required for Symmetric IRB.',
            'Or `vni 50001` (`routing`) under `interface vxlan 1` or `vrf TENANT-CORP` `route-target` differs between Leaf-1 and Leaf-2.'
          ],
          resolution: [
            'Inspect `show bgp l2vpn evpn` details on a Type-2/Type-5 prefix and confirm `RT`, `Router MAC`, and `Encapsulation: VXLAN` communities are present.',
            'Verify `vni 50001` + `routing` under `interface vxlan 1` matches identically across every VTEP in `TENANT-CORP`.'
          ]
        },
        {
          symptom: 'Small ICMP pings (`64` bytes) succeed across VXLAN, whereas SSH/HTTPS/TLS payloads stall between endpoints on different VTEPs.',
          causes: [
            'Underlay spine-leaf interfaces default to `1500` MTU instead of jumbo (`9198`), dropping 1500-byte endpoint frames once 50-byte VXLAN encapsulation is added.',
            'Path MTU Discovery (`ICMP Fragmentation Needed`) is blocked across the underlay.'
          ],
          resolution: [
            'Test underlay jumbo path directly: `ping 10.255.0.12 source 10.255.0.11 datagram-size 8900 do-not-fragment`.',
            'Configure `mtu 9198` and `ip mtu 9198` consistently on every physical underlay port and L3 transit interface.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does AOS-CX EVPN-VXLAN use Symmetric IRB (`L3VNI` per VRF) instead of Asymmetric IRB in large campus or data center fabrics?',
          a: 'Asymmetric IRB routes on the ingress leaf directly into the destination `L2VNI`, forcing EVERY leaf switch in the fabric to instantiate EVERY VLAN and SVI—wasting VLAN scale and ARP/MAC TCAM. **Symmetric IRB** encapsulates routed packets using a shared **`L3VNI`** assigned to the tenant VRF, so each leaf only needs the VLANs locally attached to its own access ports.',
          difficulty: 'Principal'
        },
        {
          q: 'In an AOS-CX VSX pair acting as a border or aggregation VTEP, why do both peers configure the same `virtual-ip` under `interface vxlan 1`?',
          a: 'Downstream servers or access switches dual-home to both VSX peers via MC-LAG, meaning return traffic from remote VTEPs can hash onto either peer. Sharing a single Anycast **`virtual-ip`** under `interface vxlan 1` makes the entire VSX pair appear as one logical VTEP across EVPN Type-2/3/5 advertisements and VXLAN encapsulation.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Validate EVPN Type-2/3/5 Routes, Underlay Jumbo MTU & Symmetric IRB',
        objectives: [
          'Verify OSPF underlay jumbo MTU (`ping ... datagram-size 8900 df-bit`) before building VXLAN.',
          'Trace Type-2 MAC/IP and Type-5 prefix installation with `L3VNI` Symmetric IRB.'
        ],
        steps: [
          'Configure two AOS-CX simulator VTEPs (`10.255.0.11` / `10.255.0.12`) peering via BGP `l2vpn evpn` with `send-community extended`.',
          'Map `VLAN 110 -> vni 10110` (`L2VNI`), `VLAN 120 -> vni 10120`, and `VRF TENANT-CORP -> vni 50001` (`routing` L3VNI).',
          'Verify `show evpn mac-ip`, `show vxlan tunnel-table`, and `show arp-suppression cache` populate cleanly across VTEPs.'
        ]
      },
      references: [
        {
          label: 'Aruba AOS-CX 10.13 VXLAN & BGP EVPN Configuration Guide',
          url: 'https://arubanetworking.hpe.com/techdocs/AOS-CX/10.13/PDF/vxlan.pdf'
        },
        {
          label: 'RFC 7432: BGP MPLS-Based Ethernet VPN (EVPN Control Plane)',
          url: 'https://datatracker.ietf.org/doc/html/rfc7432'
        }
      ]
    },
    3.5
  );

  // ---------------------------------------------------------------------------
  // 16. aruba-central-hierarchy-multi-edit
  // ---------------------------------------------------------------------------
  addTopic(
    aruba,
    arubaMonitoringCat,
    subArubaCentral,
    {
      id: 'aruba-central-hierarchy-multi-edit',
      title: 'Aruba Central UI Groups vs Template Groups vs Multi-Edit Variables, Drift Alerts & Firmware Compliance',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Choose cleanly between Aruba Central UI Groups + MultiEdit vs Template Groups + Variables, eliminate config drift/syntax push failures, and enforce Firmware Compliance.',
      tags: ['Aruba Central', 'UI Groups', 'Template Groups', 'MultiEdit', 'Variables', 'Firmware Compliance', 'Drift'],
      overview: 'HPE Aruba Networking Central offers three switch configuration models—**UI Groups**, **MultiEdit** (inside UI Groups), and **Template Groups** with CSV **Variables**—and picking the wrong model or blindly moving devices between groups causes immediate config wipes or sync lockouts. Senior operators understand how UI Group GUI toggles merge with MultiEdit CLI overrides, why Template Groups fail completely if a single model-incompatible CLI line slips in, and how **Configuration Status** audits and **Firmware Compliance** windows govern fleet stability.',
      keyConcepts: [
        {
          term: 'UI Groups vs Template Groups (Mutual Exclusivity)',
          detail: 'In Aruba Central, a switch group is EITHER a **UI Group** (configured via GUI forms + MultiEdit CLI) OR a **Template Group** (configured strictly via text templates + per-device CSV variables like `%_sys_ip%`, `%hostname%`). Template Groups offer zero GUI switch menus and zero MultiEdit support—ideal for uniform brownfield/greenfield 6200/6300 access standardization at 500+ branch scale.'
        },
        {
          term: 'MultiEdit Mode (UI Group CLI Power Tool)',
          detail: 'Available **ONLY inside UI Groups**, **MultiEdit** displays live AOS-CX running configuration across one or multiple switches simultaneously with syntax highlighting, autocomplete, and diff checking—allowing engineers to configure advanced features not exposed in Central UI forms (like custom BGP route-maps or EVPN tweaks) without losing UI Group management.'
        },
        {
          term: 'Template Variables & Sync Failure Diagnostics',
          detail: 'Template Groups render device configs using `%variable%` tokens + conditional `%if ...%` logic. **Trap**: if ONE CLI line inside a template fails AOS-CX parser validation on a target switch (e.g., an unsupported SFP28 port command on a 24-port model), the switch enters `Failed` / `Synchronization Pending` state and blocks future Central pushes until fixed.'
        },
        {
          term: 'Configuration Drift, Local CLI Locks & Firmware Compliance',
          detail: 'Once managed by Central (`aruba-central` connected), local console/SSH `config` writes are locked by default (`aruba-central support-mode` temporarily unlocks CLI for emergency break-glass—triggering a **Config Drift** warning in Central!). **Firmware Compliance** schedules automated staggered AP/Switch/Gateway upgrades per group during maintenance windows.'
        }
      ],
      architectureDetails: [
        'Safe Group Migration Rule (Preventing Config Wipe on Move): Moving an AOS-CX switch FROM a UI Group INTO a Template Group (or vice versa) without staging pushes the target group’s baseline config immediately—overwriting VLANs, uplinks, and management SVIs! Always clone or pre-populate the destination Template/UI Group, capture a local switch `checkpoint`, and verify uplink reachability (`aruba-central` cloud path) before moving devices across group types.',
        'UI Path Navigation for Daily Ops: `Global > Organization > Groups` (create UI vs Template group, inspect group type flags); `<Group> > Devices > Switches > Config` (toggle `UI` vs `MultiEdit` in top-right); `<Group> > Devices > Switches > Config Status` (audit exact line-level `In Sync` vs `Failed` parser errors); and `Global > Firmware` (set Group `Compliance` version + auto-reboot schedule).',
        'Preconditions Before Pushing Template Edits or Firmware Compliance: Validate MultiEdit syntax against a single non-critical canary switch first; confirm Template `%if model==...%` conditionals cover every switch hardware SKU in the group; verify `aruba-central` cloud TLS reachability (`show aruba-central`) and DNS/NTP parity across all switches; and set Firmware Compliance schedules explicitly inside approved maintenance windows.',
        'Operational Risk Warning: Enabling `Auto` Firmware Compliance globally without checking per-group maintenance schedules forces immediate daytime reboots across access switches and APs; similarly, using `aruba-central support-mode` permanently without reconciling edits back into Central creates silent drift that is overwritten on the next template sync.',
        'Deterministic Rollback Procedure: (1) If a MultiEdit or Template commit breaks switch connectivity or fails `Config Status`, click `Audit > Config Status` to identify the exact rejected line, revert the template/MultiEdit snippet to the previous Git/Central version, or—if cloud connectivity dropped (`show aruba-central` disconnected)—console in, enable temporary `aruba-central support-mode`, and execute `checkpoint rollback <pre-change>` before re-syncing Central.'
      ],
      cliConfigs: [
        {
          title: 'AOS-CX Template Group Snippet with Conditional Model & Variable Logic',
          platform: 'Aruba Central Template Group (AOS-CX Syntax)',
          code: `! Aruba Central UI Path: <Template Group> > Devices > Config > Templates
! Per-Device Variables uploaded via CSV: _sys_hostname, _sys_mgmt_ip, _sys_gw, access_vlan
hostname %_sys_hostname%
ntp server 10.10.0.50 iburst
!
%if _sys_model=JL663A%
interface 1/1/51
  description UPLINK-CORE-1
  no shutdown
  vlan trunk allowed 1,10,20,100
%endif%
!
interface vlan 10
  ip address %_sys_mgmt_ip%
ip route 0.0.0.0/0 %_sys_gw%`
        },
        {
          title: 'AOS-CX Central Agent Status, Drift Lock & Emergency Support-Mode Recovery CLI',
          platform: 'AOS-CX 10.14 / 10.15 Switch CLI',
          code: `! 1. Verify Aruba Central cloud connection, group assignment & sync state (Read-Only)
show aruba-central
show system resource-utilization
show running-config current-context

! 2. Emergency Break-Glass ONLY if Central unreachable & local rollback required:
! configure terminal
!   aruba-central support-mode enable
! exit
! checkpoint rollback PRE_CENTRAL_CHANGE
! Disable support-mode once Central connectivity & template parity are restored`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show aruba-central` reports `Connection status: connected`, `Server URL: ...central.arubanetworks.com`, and `Configuration state: In-Sync`. Central `Config Status` confirms zero parser failures across all template variables (`%_sys_hostname%`, `%_sys_mgmt_ip%`), while Group Firmware Compliance shows target switches scheduled cleanly for `02:00` Sunday maintenance.',
      comparisonTable: {
        title: 'Aruba Central Switch Management Modes Comparison',
        headers: ['Feature', 'UI Group (Form GUI)', 'UI Group + MultiEdit', 'Template Group + Variables'],
        rows: [
          ['Configuration Interface', 'Visual WebUI menus & sliders', 'Multi-device live CLI editor inside UI Group', 'Text templates (`%var%`) + CSV upload'],
          ['Advanced CLI Feature Coverage', 'Subset exposed in Central UI', '100% AOS-CX CLI features supported', '100% AOS-CX CLI features supported'],
          ['GitOps / Bulk 500-Site Repeatability', 'Manual per-group UI clicks', 'Good for 5–50 customized switches', 'Best for 100–5,000 standardized branches'],
          ['Switching Group Type Impact', 'Can toggle MultiEdit freely', 'Shares state cleanly with UI Group', 'Moving UI <-> Template overwrites device config!']
        ]
      },
      troubleshooting: [
        {
          symptom: 'An AOS-CX 6200 switch in Aruba Central shows `Synchronization Failed` / `Config Error` after pushing a new SNMP/ACL snippet.',
          causes: [
            'Template Group pushed a syntax/interface number (e.g., `1/1/52` on a 24-port switch) or command unsupported on that specific AOS-CX model/version.',
            'Or `aruba-central support-mode` was left enabled, blocking Central config synchronization.'
          ],
          resolution: [
            'Open `<Group> > Devices > Switches > Config Status` in Aruba Central to view the exact CLI line rejected by the switch parser.',
            'Wrap model-specific interfaces in `%if _sys_model=...%` conditionals (or verify `no aruba-central support-mode` on the switch).'
          ]
        },
        {
          symptom: 'A switch moved into a new Template Group loses SSH/uplink connectivity immediately upon connecting to Central.',
          causes: [
            'The target Template Group lacked uplink trunk VLANs or management `ip route 0.0.0.0/0`, causing Central to overwrite the switch’s running config and sever its own cloud tunnel.',
            'Missing variable row in the uploaded CSV for that switch serial/MAC.'
          ],
          resolution: [
            'Console into the switch, verify `show aruba-central`, enable `aruba-central support-mode` temporarily, and run `checkpoint rollback` (or restore uplink/default route).',
            'Fix the missing template lines/CSV variables before disabling `support-mode`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can you use MultiEdit inside an Aruba Central UI Group, yet MultiEdit is completely disabled in a Template Group?',
          a: 'In UI Groups, Central maintains a structured schema where GUI forms and MultiEdit CLI commands translate symmetrically into the switch OVSDB config—allowing engineers to drop into CLI for features not yet exposed in the UI. Template Groups operate purely by rendering flat text templates + CSV variables; mixing UI/MultiEdit edits into a text template would create unresolvable merge conflicts.',
          difficulty: 'Senior'
        },
        {
          q: 'What happens if an engineer runs `aruba-central support-mode` on a Central-managed AOS-CX switch to troubleshoot an outage and forgets to turn it off?',
          a: 'Enabling `support-mode` unlocks local CLI write access and suspends Central config push enforcement—leaving the switch out of sync (`Config Drift`) with its group template/UI policy. Later, disabling `support-mode` or pushing a Central update overwrites those local emergency edits unless they are replicated inside Central first.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate MultiEdit Syntax, Template Conditionals & Support-Mode Recovery',
        objectives: [
          'Distinguish UI Group + MultiEdit workflows from Template Group CSV variable models.',
          'Practice `Config Status` failure diagnosis and safe `aruba-central support-mode` break-glass recovery.'
        ],
        steps: [
          'Draft a Template Group snippet with `%if _sys_model=...%` conditionals protecting 24-port vs 48-port uplink interfaces.',
          'Verify all required CSV variables (`_sys_hostname`, `_sys_mgmt_ip`, `_sys_gw`) are populated before assigning a device.',
          'Review `show aruba-central` and document exact steps to recover locally via `checkpoint rollback` if a faulty push severs Central connectivity.'
        ]
      },
      references: [
        {
          label: 'Aruba Central Managing AOS-CX Switches in UI Groups',
          url: 'https://arubanetworking.hpe.com/techdocs/central/latest/content/nms/aos-cx/cfg/conf-cx-ui-groups.htm'
        },
        {
          label: 'Aruba Central Using MultiEdit Mode for AOS-CX Switches',
          url: 'https://arubanetworking.hpe.com/techdocs/central/latest/content/nms/aos-cx/cfg/conf-cx-using-multiedit.htm'
        },
        {
          label: 'Aruba Central Template Groups & Variables for AOS-CX',
          url: 'https://arubanetworking.hpe.com/techdocs/central/latest/content/nms/aos-cx/get-started/prov-tmplt-cx.htm'
        },
        {
          label: 'Aruba Central Firmware Compliance & Lifecycle Upgrades',
          url: 'https://arubanetworking.hpe.com/techdocs/central/latest/content/nms/maintenance/firmware.htm'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 17. aruba-aos10-microbranch-overlay
  // ---------------------------------------------------------------------------
  addTopic(
    aruba,
    arubaWirelessCat,
    subArubaAos10,
    {
      id: 'aruba-aos10-microbranch-overlay',
      title: 'Aruba AOS-10 Microbranch vs Tunneled/Bridge SSIDs, Role-Based Forwarding & WAN Uplinks Failover',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Replace physical branch gateways in small sites with AOS-10 Microbranch APs combining Cloud Orchestrated IPsec overlays, CL2 vs DL3 vs NATed role forwarding, and WAN SLA failover.',
      tags: ['Aruba', 'AOS-10', 'Microbranch', 'VPNC', 'Cloud Auth', 'WAN Failover', 'CL2', 'DL3'],
      overview: 'In **AOS-10**, an **EdgeConnect Microbranch** AP eliminates dedicated branch gateways at small offices, clinics, and executive homes by terminating **IPsec SD-WAN overlay tunnels directly from the AP** back to datacenter **VPN Concentrator (VPNC) clusters** under Aruba Central orchestration. Unlike standard Campus APs (which offer Tunneled/Bridge/Mixed SSIDs across local Gateways), Microbranch APs support three distinct per-SSID/per-role forwarding topologies—**Centralized L2 (CL2)**, **Distributed L3 (DL3)**, and **Distributed L3 NATed**—backed by dual-uplink WAN SLA health monitoring.',
      keyConcepts: [
        {
          term: 'Campus AP (Bridge/Tunneled) vs Microbranch AP Architecture',
          detail: 'Standard **Campus APs** run in `AP-Only` (local Bridge) or `AP + Gateway` (GRE/IPsec Tunneled or Mixed role-based forwarding) inside a corporate LAN. **Microbranch APs** sit directly on untrusted residential/branch broadband/LTE links, run stateful PEF firewalling + local DHCP/NAT + Policy-Based Routing on the AP itself, and build IPsec overlays to Hub VPNCs without any on-site Gateway.'
        },
        {
          term: 'Microbranch Forwarding Modes: CL2 vs DL3 vs DL3 NATed',
          detail: '**Centralized L2 (CL2)** bridges client traffic via GRE-over-IPsec straight to the Hub VPNC (which owns the subnet/DHCP/default gateway—ideal for zero local routing complexity and preserving IP across multi-AP micro-branches). **Distributed L3 (DL3)** makes the Microbranch AP the local client default gateway, routing corporate prefixes over IPsec via **Route Orchestration** while breaking internet out locally. **DL3 NATed** isolates guest/untrusted SSIDs via local source-NAT directly out the AP WAN.'
        },
        {
          term: 'VPNC Cluster & Cloud Orchestrated Route Tables',
          detail: 'Aruba Central **Cloud Route Orchestrator** automatically learns Microbranch DL3 subnets and exchanges them with Hub VPNC BGP/OSPF peers (using **VRRP VIP** for CL2 and redundant IPsec tunnels to Primary/Secondary VPNC DCs), eliminating manual static IPsec crypto-maps.'
        },
        {
          term: 'Dual-WAN Uplinks (Ethernet + USB LTE/5G) & SLA Failover',
          detail: 'Microbranch APs monitor Primary WAN (`E0` Ethernet) vs Backup WAN (`USB LTE` or `E1` Ethernet) using synthetic **WAN Health Checks** (ICMP/HTTP probes toward corporate DC / internet targets). On loss/latency breach, IPsec tunnels and local NAT breakouts fail over automatically onto the cellular/backup link.'
        }
      ],
      architectureDetails: [
        'CL2 vs DL3 Multi-AP Microbranch Roaming Trap: In a small branch deploying 2–3 Microbranch APs wired onto a local switch, **DL3** assigns distinct subnets per AP unless configured carefully, breaking L2 roaming! For multi-AP microbranches requiring seamless IP persistence, either use **Centralized L2 (CL2)** back to the VPNC or deploy an on-site AOS-10 Gateway.',
        'MTU & PMTU Clamping Over Residential Broadband/LTE: Residential PPPoE (`1492` MTU) and 4G/5G LTE (`1428` MTU) plus Microbranch IPsec/GRE headers (`~60–80 bytes`) leave effective inner payload MTU around `1350–1380 bytes`. Always configure TCP MSS clamping (`1350`) on Microbranch/VPNC tunnels so TLS handshakes and SaaS APIs never stall.',
        'Preconditions Before Deploying Microbranch AP Groups: Place Microbranch APs in a **dedicated AOS-10 Microbranch AP Group** (NEVER mix Campus APs and Microbranch APs in one group!); verify Hub VPNC cluster licensing (`Foundation`/`Advanced` SD-Branch + Central AP licenses) and static public IPs (`UDP 4500/500`) on VPNC WAN interfaces; and confirm Route Orchestrator hub-to-spoke CIDR non-overlap.',
        'Operational Risk Warning: Converting an existing active Campus AP into a Microbranch group re-provisions its uplink into a stateful WAN/NAT router—which immediately drops bridged LAN trunking and triggers reboot; likewise, omitting local internet DNS/split-tunnel bypass rules forces 100% of Zoom/M365 media across Hub VPNC links unnecessarily.',
        'Deterministic Rollback Procedure: (1) Retain the baseline Campus/Bridge AP Group untouched and migrate only 1–2 pilot Microbranch APs initially; (2) If IPsec tunnels fail to establish (`show crypto ipsec sa` down) or clients fail DHCP/routing, move the pilot AP back to the prior AP Group in Central (`Devices > Access Points > Move`) or bypass failing PBR policies to local DL3 NAT internet breakout while verifying VPNC UDP/4500 firewall permits.'
      ],
      cliConfigs: [
        {
          title: 'AOS-10 Microbranch Group Navigation & VPNC IPsec/Route Verification CLI',
          platform: 'Aruba Central UI Clickpath & AOS-10 VPNC CLI',
          code: `# --- Aruba Central UI Path (Microbranch Configuration) ---
# 1. Global > Organization > Groups -> Create Group (Type: Access Points, Persona: Microbranch)
# 2. <MB-Group> > Devices > Access Points > WAN -> Configure Uplink E0 (Primary) + USB LTE (Backup) + Health Check
# 3. <MB-Group> > Security > Tunnels -> Bind Primary/Secondary VPNC Clusters (IPsec UDP/4500)
# 4. <MB-Group> > Wireless > SSID -> Select Forwarding Mode:
#      - Corp-SSID: Distributed L3 (DL3) + Policy-Based Routing (Corp -> VPNC, M365 -> Local Breakout)
#      - Guest-SSID: Distributed L3 NATed (Local Breakout Only)

# --- Verify Microbranch Tunnels & Routes on Hub VPNC Gateway (Read-Only) ---
show crypto isakmp sa
show crypto ipsec sa
show datapath tunnel-table
show ip route`
        },
        {
          title: 'Inspect Microbranch AP Uplink Health, Overlay Tunnels & Client Roles (AP CLI)',
          platform: 'Aruba AOS-10 Microbranch AP CLI (Read-Only)',
          code: `# 1. Verify AP WAN uplinks (E0 vs USB LTE failover state) & SLA probe metrics
show ap uplink
show wan-health-check status

# 2. Inspect active Microbranch IPsec overlay tunnels & Cloud Route Orchestrator table
show ap tunnel summary
show ip route

# 3. Inspect connected wireless clients, assigned user-role & forwarding mode (CL2/DL3/NAT)
show ap association
show user-table`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show ap uplink` on the Microbranch AP shows `eth0` Active (`SLA: Up, Loss: 0%, RTT: 14ms`) and `usb-lte` Standby (`Ready`). `show ap tunnel summary` lists dual IPsec tunnels (`UP`) to Primary and Secondary VPNC clusters, while `show user-table` confirms corporate clients mapped to `Role: corp-employee` (`DL3`) and guests isolated to `Role: guest-nat` (`DL3-NAT`).',
      comparisonTable: {
        title: 'AOS-10 Microbranch Forwarding Modes Comparison',
        headers: ['Forwarding Mode', 'Default Gateway Location', 'Multi-AP Roaming IP Persistence', 'Best Enterprise Use Case'],
        rows: [
          ['Centralized L2 (CL2)', 'Hub VPNC (VRRP VIP)', 'Yes (seamless across APs via VPNC)', 'Small 2–3 AP clinics/branches needing zero local L3'],
          ['Distributed L3 (DL3)', 'Microbranch AP itself', 'Local to single AP subnet', 'Single-AP remote branches wanting local SaaS breakout + Corp IPsec'],
          ['Distributed L3 NATed', 'Microbranch AP (NATed)', 'Local NAT only', 'Guest Wi-Fi, contractors, or isolated local internet access'],
          ['Campus Tunneled/Bridge', 'Local Campus Switch / GW Cluster', 'Full campus-wide seamless roaming', 'Standard offices/campuses with on-site Gateway/LAN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Microbranch AP comes online in Aruba Central (`eth0` internet UP), yet `Corp-SSID` clients cannot reach datacenter servers (`show crypto ipsec sa` empty).',
          causes: [
            'Upstream ISP / hotel / branch NAT firewall blocks outbound IPsec NAT-T (`UDP/4500`) or IKE (`UDP/500`) toward the Hub VPNC public IP.',
            'VPNC Hub Gateway lacks matching Microbranch group assignment or valid SSL/device certificate trust in Central.'
          ],
          resolution: [
            'Run `show ap tunnel summary` on the Microbranch AP and `show crypto isakmp sa` on the VPNC Gateway.',
            'Verify enterprise perimeter firewall permits `UDP/500` and `UDP/4500` inbound to the VPNC WAN VIPs and check VPNC route-orchestration state.'
          ]
        },
        {
          symptom: 'Teams/Zoom calls or SaaS uploads freeze on Microbranch `DL3` SSID while small web pages load slowly.',
          causes: [
            'Missing TCP MSS clamping (`1350`) over PPPoE/LTE WAN + IPsec header overhead causing PMTUD blackholing.',
            'Or `Corp-SSID` lacks local SaaS breakout rules, hairpining all Microsoft 365/Zoom media over cellular backup LTE.'
          ],
          resolution: [
            'Enable TCP MSS clamping (`1350` bytes) on Microbranch WAN / tunnel interfaces.',
            'Verify Role-Based Policy Routing breaks out trusted SaaS (`M365`/`Zoom`) locally via `eth0` while reserving corporate RFC 1918 for VPNC IPsec.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How do Centralized L2 (CL2) and Distributed L3 (DL3) differ for a 2-AP AOS-10 Microbranch site vs a single-AP home office?',
          a: 'In **CL2**, the Hub VPNC owns the client subnet and default gateway via GRE-over-IPsec—so a laptop roaming between AP1 and AP2 in a 2-AP clinic preserves its IP cleanly, though all traffic tunnels to the hub. In **DL3**, each Microbranch AP acts as its own local L3 default gateway with Route Orchestration—great for a 1-AP branch needing local internet/SaaS breakout, but awkward if clients roam across separate AP subnets.',
          difficulty: 'Principal'
        },
        {
          q: 'Why must Microbranch APs NEVER be mixed into a standard Campus AP Group inside Aruba Central?',
          a: 'Campus AP Groups and Microbranch AP Groups apply fundamentally incompatible device personas: Microbranch turns the AP into a stateful WAN edge router with NAT, DHCP servers, local PBR, and VPNC IPsec orchestration. Moving a live Campus AP into a Microbranch group breaks existing trunked campus VLAN bridging immediately.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Design Microbranch CL2 vs DL3 Policy Routing & WAN SLA Failover',
        objectives: [
          'Map corporate vs guest traffic across `DL3` PBR, `DL3 NATed`, and `CL2` forwarding modes.',
          'Configure WAN Health Check thresholds and validate VPNC `UDP/4500` IPsec peering.'
        ],
        steps: [
          'Design an AOS-10 Microbranch template specifying `eth0` Primary + `USB LTE` Backup with synthetic RTT/loss SLA failover.',
          'Define Role-Based Policies routing `10.0.0.0/8` via VPNC IPsec (`MSS 1350`) and `SaaS/Internet` via local breakout.',
          'Document `show ap uplink`, `show ap tunnel summary`, and VPNC `show crypto ipsec sa` verification checks.'
        ]
      },
      references: [
        {
          label: 'Aruba AOS-10 Architecture Overview & Microbranch Capabilities',
          url: 'https://arubanetworking.hpe.com/techdocs/central/latest/content/aos10x/aos10x-overview/architecture-overview-aos10.htm'
        },
        {
          label: 'Aruba AOS-10 AP-Only & Distributed Design Guide',
          url: 'https://arubanetworking.hpe.com/techdocs/aos/aos10/design/ap-only/'
        },
        {
          label: 'Aruba AOS-10 Traffic Forwarding & Role Modes',
          url: 'https://arubanetworking.hpe.com/techdocs/aos/aos10/design/forwarding/'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 18. aruba-wifi-roaming-80211kvr-tshoot
  // ---------------------------------------------------------------------------
  addTopic(
    aruba,
    arubaWirelessCat,
    subArubaRoaming,
    {
      id: 'aruba-wifi-roaming-80211kvr-tshoot',
      title: 'Client Roaming Internals: RSSI Sticky Thresholds, 802.11k Neighbor Reports, 802.11r FT (OtD vs OtA) & 802.11v',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Diagnose sticky clients and VoIP roaming drops by isolating client scan thresholds, 802.11k neighbor pruning, 802.11r Over-the-Air vs Over-the-DS failures, and 802.11v BTM + KMS key caching.',
      tags: ['Aruba', '802.11k', '802.11r', '802.11v', 'ClientMatch', 'KMS', 'OtA vs OtD', 'Roaming'],
      overview: 'Clients—not Access Points—always make the final roaming decision. Understanding why mobile devices hang onto a weak `-80 dBm` AP ("sticky client"), how **802.11k** trims off-channel scanning from 500ms+ down to `<50ms`, why **802.11r Fast BSS Transition Over-the-DS (OtD)** fails silently on certain Intel/Zebra/IoT drivers compared to **Over-the-Air (OtA)**, and how **802.11v BTM (`ClientMatch`)** and **AOS-10 Cloud KMS** keep voice/VDI drops under `<50ms` separates elite wireless troubleshooters from guesswork.',
      keyConcepts: [
        {
          term: 'Client Roaming Triggers & Sticky Client Asymmetry',
          detail: 'Enterprise Wi-Fi NICs typically begin scanning only when RSSI drops below their OS trigger (e.g., `-70 dBm` on macOS/iOS, `-75 dBm` on Windows/Android) AND a candidate AP measures `+8 to +12 dB` stronger. Over-powered APs (`21–24 dBm`) fool the client into seeing `-68 dBm` downstream while the client’s `14 dBm` radio cannot push ACKs back upstream—producing sticky packet loss.'
        },
        {
          term: '802.11k Neighbor Reports (Eliminating Blind Off-Channel Scans)',
          detail: 'Without 802.11k, a client must scan 25+ channels across 5 GHz and 6 GHz (`~20–40ms` per channel = `>600ms` of audio jitter!). With **802.11k**, the current AP returns a concise **Neighbor Report** containing only the exact channels/BSSIDs of nearby APs—letting the client probe 3–4 neighbor channels in `<50ms` (essential for **6 GHz**, where `PSC` + RNR + 11k prevent 59-channel scan delays!).'
        },
        {
          term: '802.11r Fast BSS Transition: Over-the-Air (OtA) vs Over-the-DS (OtD)',
          detail: '802.11r eliminates full 4-packet EAP-TLS/RADIUS round-trips during roams using cached `PMK-R1` keys. **Over-the-Air (OtA)** sends the FT Auth directly to the new target AP over the RF air; **Over-the-DS (OtD)** tunnels FT Action frames through the OLD AP across the wired network—which fails frequently when legacy clients drop FT Action frames or old AP signal fades mid-roam! Best practice: prefer **OtA** (`no ft-over-ds`) and validate legacy IoT drivers before enabling 11r.'
        },
        {
          term: '802.11v BSS Transition Management (BTM) & AOS-10 KMS',
          detail: 'Aruba **ClientMatch** monitors client SNR, retries, and sticky behavior and dispatches **802.11v BTM Request** frames (`Disassociation Imminent` optional) nudging sticky devices toward a better AP. In AOS-10, **Aruba Central Key Management Service (KMS)** proactively pushes OKC PMKIDs and 802.11r R1 keys to AirMatch neighbor APs via the cloud.'
        }
      ],
      architectureDetails: [
        'Why 6 GHz Roaming Fails Without RNR + 802.11k: Scanning all fifty-nine 20-MHz channels in 6 GHz blindly takes over 1.5 seconds! Wi-Fi 6E/7 depends on **Reduced Neighbor Reports (RNR)** inside 2.4/5 GHz beacons (discovering initial 6 GHz BSS) plus **802.11k Neighbor Reports** and **PSC (Preferred Scanning Channels)** so roaming handoffs stay under 50ms.',
        'Dissecting a Slow Roam in Wireshark (L2 Air Capture vs Wired RADIUS): Capture simultaneously on the target channel (via AirTool / AP PCAP) and ClearPass Access Tracker. If `Reassociation -> 4-Way Handshake` takes `<40ms` with NO RADIUS Access-Request, **11r/OKC fast roaming succeeded**. If `EAPOL Start / EAP-Identity` triggers full RADIUS EAP-TLS (`250–900ms`), KMS key caching or 802.11r/OKC failed!',
        'Preconditions Before Tuning Roaming Profiles (11k/11r/11v/TX Power): Verify cell overlap (`-65 dBm` primary / `-70 dBm` secondary at 5 GHz/6 GHz); match AP max TX power (`12–17 dBm` 5 GHz) to mobile device TX capability; test target enterprise laptop/handheld drivers in a staging SSID before toggling `802.11r` (some Zebra/medical devices reject `AKM 00-0F-AC:3/4` FT beacons completely!); and verify AirMatch / ClientMatch is active in Central.',
        'Operational Risk Warning: Enabling `802.11r` on an existing WPA2-Enterprise SSID alters the RSN Information Element (AKM suite `FT-802.1X`) in beacons—causing older Windows/IoT/scanner supplicants that do not parse FT AKMs to **fail initial association altogether** (`Reason: Invalid AKMP`); similarly, turning on aggressive `802.11v` forced disassociation drops active SIP calls mid-transition.',
        'Deterministic Rollback Procedure: (1) Always test 802.11r changes on a canary SSID or single floor AP Group before campus-wide push; (2) If legacy clients fail to connect or roam after enabling 802.11r / OtD, immediately disable `802.11r` (falling back to **OKC + 802.11k/v**) or disable `over-the-ds` (`OtA` only) in the Central SSID profile and verify `show ap debug client-table` re-associates clients within 30 seconds.'
      ],
      cliConfigs: [
        {
          title: 'Configure AOS-10/Central Roaming Profile: 802.11k, 802.11v, 802.11r (OtA) & Balanced TX',
          platform: 'Aruba AOS-10 / AOS-8 WLAN & Radio Profile',
          code: `! 1. Enterprise Voice/VDI SSID: Enable 11k, 11v, OKC & 802.11r Over-the-Air (avoid OtD traps)
wlan ssid-profile CORP-ENT-8021X
  opmode wpa3-aes-ccm-128
  dot11k-enable
  dot11v-enable
  okc-enable
  dot11r-enable
  ! Prefer Over-the-Air FT over Over-the-DS for higher client driver compatibility
  no dot11r-ft-over-ds
exit

! 2. Match 5 GHz AP TX power to client TX capability to eliminate sticky clients
rf dot11a-radio-profile CORP-5GHZ-OFFICE
  min-tx-power 9
  max-tx-power 15
  channel-width 20mhz
exit`
        },
        {
          title: 'Diagnose Client Roaming History, PMK/FT Key Caching & ClientMatch Steering (Read-Only)',
          platform: 'Aruba AOS-10 / AOS-8 AP Diagnostic CLI',
          code: `! 1. Check live client association, SNR, TX/RX rates, 11k/v/r flags & roaming state
show ap debug client-table ap-name AP-FL3-012
show ap debug client-stats <client-mac>

! 2. Inspect AOS-10 Cloud KMS PMK / R1 key cache synchronization across neighbor APs
show ap debug key-cache
show ap debug neighbor-list

! 3. Inspect ClientMatch 802.11v BTM steering events & rejection reasons
show ap client-match history
show ap client-match summary`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show ap debug key-cache` confirms `PMK-R1` / `OKC` keys pre-staged on adjacent `AirMatch` neighbor APs via Central KMS. `show ap debug client-table` lists `Flags: KVR` active with client RSSI hovering `-62 to -66 dBm`, while `show ap client-match history` logs clean `BTM Success` steers (`<35ms` handoff) with zero full EAP-TLS re-authentications in ClearPass.',
      comparisonTable: {
        title: '802.11k / 802.11r / 802.11v & OKC Roaming Standards Matrix',
        headers: ['Standard / Feature', 'Layer / Frame Mechanism', 'Latency / Benefit', 'Real-World Compatibility Trap'],
        rows: [
          ['802.11k (Neighbor Report)', 'AP sends pruned list of neighbor channels/BSSIDs', 'Cuts scan time from >600ms to <50ms', 'Requires valid AirMatch/RRM neighbor visibility'],
          ['802.11r Over-the-Air (OtA)', 'FT Auth frames sent directly to target AP', 'Zero RADIUS round-trip (<30ms roam)', 'Legacy IoT/scanner NICs may reject FT AKM in beacons!'],
          ['802.11r Over-the-DS (OtD)', 'FT Action frames relayed via old AP over wire', 'No off-channel Auth before reassociate', 'Fails frequently on Intel/macOS/Zebra drivers or poor old-AP RSSI'],
          ['802.11v (BTM) + ClientMatch', 'AP suggests/steers client to higher-SNR AP', 'Fixes sticky `-80 dBm` laptops/scanners', 'Client OS can still ignore polite BTM unless Disassoc Imminent']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Teams/VoIP calls stutter for 1.5 seconds when walking between floors even though `802.11r` and `802.11k` are enabled.',
          causes: [
            'APs are using `802.11r Over-the-DS (OtD)` and the client’s Wi-Fi driver fails OtD action frames, falling back to full EAP-TLS authentication (`~1s+`).',
            'Or Central KMS key-sync delay / firewall block prevented the target AP from receiving the client’s `PMK-R1` key beforehand.'
          ],
          resolution: [
            'Switch 802.11r from Over-the-DS to **Over-the-Air (`no dot11r-ft-over-ds`)** and verify via `show ap debug key-cache` + ClearPass Access Tracker (no new `Access-Request` during roam).',
            'Capture an over-the-air wireless trace and check `Auth/Reassoc` timing vs `EAPOL` frames.'
          ]
        },
        {
          symptom: 'All legacy barcode scanners or medical pumps suddenly disconnect and report `Authentication Failed` after enabling 802.11r on the production SSID.',
          causes: [
            '802.11r advertises FT AKM suites (`00-0F-AC:3` / `:4`) inside the SSID beacon RSN IE, which older supplicants fail to parse even when standard non-FT AKM is kept.',
            'Device Wi-Fi driver lacks 802.11r support entirely.'
          ],
          resolution: [
            'Immediately revert `no dot11r-enable` on that SSID (use **OKC + 802.11k + 802.11v** instead, or isolate modern 802.11r voice devices onto a separate SSID).',
            'Confirm scanner re-association via `show ap association`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why do wireless engineers frequently disable 802.11r Over-the-DS (OtD) in favor of Over-the-Air (OtA) despite OtD appearing cleaner on paper?',
          a: 'In Over-the-DS, the client must ask its **dying old AP** (often already at `-78 dBm` with high retries) to relay FT Action frames across the wire to the target AP before moving—and many Windows/Intel/IoT drivers have buggy OtD implementations that fail silently and fall back to slow full 802.1X re-authentication. Over-the-Air (OtA) communicates directly with the strong new target AP and proves vastly more reliable.',
          difficulty: 'Principal'
        },
        {
          q: 'How do 802.11k and Reduced Neighbor Reports (RNR) solve the 59-channel 6 GHz roaming penalty?',
          a: '6 GHz contains up to fifty-nine 20-MHz channels; blindly active-probing all of them during a roam would cause >1.5 seconds of call drops. RNR (inside 2.4/5 GHz beacons) and **802.11k Neighbor Reports** provide an exact shortlist of adjacent 5/6 GHz AP channels so the client probes only 3–4 neighbor channels in under 50ms.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Roaming Timeline Audit (802.11k/r/v + ClearPass Access Tracker)',
        objectives: [
          'Distinguish fast KMS/OKC/FT roams (<50ms) from slow full EAP-TLS re-authentications.',
          'Validate `show ap debug key-cache` and `show ap client-match history`.'
        ],
        steps: [
          'Walk a test laptop between two lab APs while running continuous `ping -i 0.05` and watching ClearPass Access Tracker.',
          'Verify whether ClearPass logs a fresh `EAP-TLS` authentication (indicates fast-roam miss) or zero RADIUS logs (OKC/11r success).',
          'Inspect `show ap debug key-cache` and `show ap client-match history` to confirm KMS key synchronization and BTM steering.'
        ]
      },
      references: [
        {
          label: 'Aruba AOS-10 Roaming Services & Cloud KMS Architecture',
          url: 'https://arubanetworking.hpe.com/techdocs/aos/aos10/services/roaming/'
        },
        {
          label: 'Aruba AOS-10 Bridge Forwarding & Roaming Design',
          url: 'https://arubanetworking.hpe.com/techdocs/aos/aos10/design/roles/bridge-fwd/'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 19. aruba-clearpass-eaptls-ocsp-crl
  // ---------------------------------------------------------------------------
  addTopic(
    aruba,
    arubaClearpassCat,
    subArubaCppmDot1x,
    {
      id: 'aruba-clearpass-eaptls-ocsp-crl',
      title: 'ClearPass EAP-TLS Authorization, Trust List CA Rotation, OCSP Responder Timeouts & Device Profiling',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Harden ClearPass EAP-TLS authentication by engineering zero-downtime Trust List CA rotation, avoiding OCSP responder timeout blackouts via CRL fallback, and chaining Device Profiling.',
      tags: ['Aruba', 'ClearPass', 'EAP-TLS', 'OCSP', 'CRL', 'Trust List', 'Device Profiling', 'PKI'],
      overview: 'Passwordless **EAP-TLS** is the gold standard for enterprise 802.1X—yet real-world PKI operations break entire campuses when intermediate CA certificates expire, when ClearPass’s **Certificate Trust List** misses an intermediate CA, or when an **OCSP responder** goes offline under `OCSP: Required` enforcement! Mastering ClearPass EAP-TLS authorization attributes (`[Endpoints Repository]`, AD `UserAccountControl`, `Certificate:Subject-SAN`), safe OCSP + CRL fallback, zero-downtime CA rotation, and multi-collector Device Profiling eliminates catastrophic NAC outages.',
      keyConcepts: [
        {
          term: 'Certificate Trust List (CTL) & CA Usage Flags (`EAP`)',
          detail: 'Under `Administration > Certificates > Trust List`, ClearPass validates client certificates ONLY against Root AND Intermediate CAs explicitly imported and enabled with **`Usage: EAP`** (note: a `Disabled` or `RADIUS`-only Trust List entry fails EAP-TLS silently with `Unknown CA`!). During CA rotation, install the NEW Root + Intermediate CA with `Usage: EAP` alongside the old CA weeks before cutover.'
        },
        {
          term: 'OCSP Verification Modes & Responder Timeout Trap',
          detail: 'Inside `Configuration > Authentication > Methods > EAP-TLS`, **`Verify Certificate using OCSP`** supports four modes: `None`, `Optional`, `Required`, and **`Required (CRL fallback)`**. **CRITICAL TRAP**: setting `Required` without CRL fallback causes 100% of campus 802.1X authentications to fail or time out whenever the internal PKI OCSP responder slows down or loses HTTP/80 reachability!'
        },
        {
          term: 'Authorization Sources Beyond Authentication (`EAP-TLS` != AD Check)',
          detail: 'EAP-TLS verifies cryptographic signature & validity, NOT whether the laptop/user is still active in Active Directory! Always bind an **Authorization Source** (`Active Directory` / `Entra ID` / `[Endpoints Repository]`) to the EAP-TLS Service so ClearPass queries `UserAccountControl` (disabled account check) and `memberOf` / `Profiling Category` before issuing a corporate Role.'
        },
        {
          term: 'Multi-Collector Device Profiling & Spoof Guardrails',
          detail: 'ClearPass **Profiler** ingests passive `DHCP` (`ip helper-address` to ClearPass!), `HTTP User-Agent`, `RADIUS` attributes, `SNMP`, and `OnGuard` to classify headless devices (`Printers`, `Cameras`, `HVAC`). Never authorize MAB devices by MAC OUI alone—require profiling `Category` + `Conflict = False` (detecting if a Windows laptop spoofed a printer MAC!).'
        }
      ],
      architectureDetails: [
        'Zero-Downtime PKI Root/Intermediate CA & RADIUS Server Certificate Rotation: Before rotating a ClearPass RADIUS Server Certificate (`Administration > Certificates > Certificate Store`), ensure ALL enterprise Windows/macOS/iOS endpoints already trust the NEW Issuing + Root CA in their GPO/MDM profiles BEFORE swapping the ClearPass RADIUS server cert—otherwise Windows/macOS clients reject the new ClearPass TLS handshake (`Validate server certificate` check fails)! Conversely, for client certs, add the new Root + Intermediate CA to ClearPass Trust List (`Usage: EAP`) weeks ahead so old and new client certs validate concurrently.',
        'OCSP Responder HTTP/80 Reachability & `Override OCSP URL`: ClearPass queries the `AIA` (`Authority Information Access`) HTTP URL embedded inside each client certificate (`http://pki.corp.local/ocsp`) from every Subscriber node! Ensure corporate firewalls permit HTTP/80 (or HTTPS) from ALL ClearPass Subscribers to the OCSP responder—or configure **`Override OCSP URL from Client`** pointing to a local highly available OCSP VIP.',
        'Preconditions Before Modifying EAP-TLS Method, OCSP Settings, or Trust List: Confirm `System > Monitoring > Access Tracker` baseline EAP-TLS latency (`<50ms` normal); verify all ClearPass Subscribers have NTP time sync (`timedatectl` / CLI `system ntp`) within `<1s` (skew breaks OCSP `thisUpdate`/`nextUpdate` validity checks!); test new CA certificates in Trust List on a canary SSID/port; and verify CRL Distribution Point (`CDP`) HTTP accessibility before enabling `Required (CRL fallback)`.',
        'Operational Risk Warning: Switching `Verify Certificate using OCSP` to strict **`Required`** (without CRL fallback) when an enterprise OCSP responder sits behind an unmonitored single IIS server—or forgetting to re-import an expiring Intermediate CA—triggers an instant, campus-wide wired and wireless authentication outage (`EAP-TLS Alert: Certificate Unknown / Revocation Check Failed`).',
        'Deterministic Rollback Procedure: (1) If EAP-TLS failures spike immediately after an OCSP or CA change, check `Access Tracker > Input / Alerts` for `OCSP error` or `Unable to verify issuer`; (2) Temporarily switch EAP-TLS method `Verify Certificate using OCSP` from `Required` to `Required (CRL fallback)` or `Optional` (via `Configuration > Authentication > Methods > EAP-TLS`) while restoring the OCSP responder or missing Intermediate CA in Trust List; (3) Confirm `Access Tracker` returns `ACCEPT` within 60 seconds.'
      ],
      cliConfigs: [
        {
          title: 'ClearPass EAP-TLS, Trust List CA Rotation & OCSP Configuration Workflow',
          platform: 'ClearPass Policy Manager 6.11 / 6.12 (UI Clickpath & Policy Logic)',
          code: `# --- 1. Zero-Downtime CA Rotation in Trust List ---
# UI: Administration > Certificates > Trust List > Add
#   - Import New Root CA + New Intermediate CA BEFORE issuing client certs
#   - Set Usage: [x] EAP (and [x] RadSec if RadSec enabled), Status: Enabled
#   - Keep OLD CA Enabled until 100% of endpoint certs rotate

# --- 2. Harden EAP-TLS Authentication Method (OCSP + CRL Fallback) ---
# UI: Configuration > Authentication > Methods > [EAP TLS] (or custom clone)
#   - Certificate Comparison: Verify SAN/CN against Authorization Source
#   - Verify Certificate using OCSP: "Required (CRL fallback)"   <-- Prevents OCSP single-point outage!
#   - Enable CRL Check + Schedule CRL Auto-Download (Configuration > Identity > CRL)

# --- 3. Authorization + Anti-Spoof Profiling Rule Order in Service ---
# UI: Configuration > Services > CORP-WIRED-DOT1X-EAPTLS
#   - Authentication Method: [EAP TLS]
#   - Authorization Sources: [Active Directory], [Endpoints Repository]
#   - Role Mapping: (Authorization:AD:userAccountControl != 514) AND (Certificate:Subject-CN EXISTS) -> [Corp-Device]
#   - Enforcement (MAB Printer Exception): Endpoint:Category == Printer AND Endpoint:Conflict == False -> [Printer-VLAN]`
        },
        {
          title: 'ClearPass CLI Diagnostics: OCSP/CRL Reachability, NTP Drift & EAP-TLS Testing',
          platform: 'ClearPass CLI (`appadmin`) & `openssl` Diagnostics',
          code: `# 1. Verify NTP sync across Publisher/Subscribers (skew breaks OCSP & TLS validity!)
system ntp status
cluster status

# 2. Test direct OCSP & CRL HTTP reachability from ClearPass CLI network shell
network curl -v http://pki.corp.local/ocsp
network curl -I http://pki.corp.local/crl/CorpIssuingCA.crl

# 3. Validate RADIUS / EAP-TLS status & live Access Tracker counters via ClearPass CLI
system service status
# Run live packet capture on ClearPass eth0 for RADIUS (1812) + OCSP HTTP (80)
# system packet-capture -i eth0 -f "port 1812 or port 80 or port 2083"`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `Access Tracker` logs `Auth Method: EAP-TLS`, `Status: ACCEPT`, `OCSP Response: Good (cached)`, and `Authorization` evaluates `Active Directory` (`Enabled`) + `Certificate:Subject-SAN`. When the primary OCSP responder is simulated offline, `Required (CRL fallback)` seamlessly validates against the cached Issuing CA CRL (`HTTP 200`), maintaining zero authentication drops.',
      comparisonTable: {
        title: 'ClearPass EAP-TLS Certificate Revocation Modes Comparison',
        headers: ['OCSP Mode Setting', 'Behavior When OCSP Healthy', 'Behavior When OCSP Down / Timeout', 'Enterprise Security / Availability Fit'],
        rows: [
          ['None', 'Skips revocation check completely', 'Authenticates revoked certs too', 'Insecure — avoid in production'],
          ['Optional', 'Checks OCSP if responder responds', 'Bypasses check silently if OCSP unreachable', 'High availability, allows revoked cert during outage'],
          ['Required', 'Enforces real-time OCSP Good verdict', 'BLOCKS ALL 802.1X LOGINS!', 'Dangerous unless multi-region HA OCSP guaranteed'],
          ['Required (CRL fallback)', 'Enforces real-time OCSP Good verdict', 'Falls back to local cached CRL automatically', 'Best-practice balance of zero-trust & resilience']
        ]
      },
      troubleshooting: [
        {
          symptom: '100% of wired and wireless corporate laptops suddenly fail 802.1X with `EAP-TLS: Certificate validation failed / OCSP request timed out` in Access Tracker.',
          causes: [
            'EAP-TLS method is set to `OCSP: Required` (without CRL fallback) and the enterprise PKI OCSP responder went down or became unreachable on HTTP/80 from ClearPass Subscribers.',
            'Or NTP time drift on a ClearPass Subscriber invalidated OCSP `nextUpdate` timestamps.'
          ],
          resolution: [
            'Verify OCSP reachability from ClearPass CLI (`network curl`) and check `system ntp status`.',
            'Switch EAP-TLS `Verify Certificate using OCSP` to `Required (CRL fallback)` with a scheduled CRL download from CDP, and restore OCSP responder availability.'
          ]
        },
        {
          symptom: 'Newly enrolled laptops fail EAP-TLS with `Alert: Unknown CA`, while laptops with certificates issued last month succeed.',
          causes: [
            'PKI issued new certificates from a freshly rotated Intermediate CA that was NOT added to `Administration > Certificates > Trust List` with `Usage: EAP`.',
            'Or the Intermediate CA was added only on the Publisher while DB replication to Subscribers failed.'
          ],
          resolution: [
            'Check `Administration > Certificates > Trust List` for both New Root and New Intermediate CAs, ensuring `Enabled = Yes` and `Usage = EAP`.',
            'Verify `cluster status` confirms healthy Publisher-to-Subscriber replication.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can switching ClearPass EAP-TLS OCSP checking to `Required` (without CRL fallback) trigger a complete enterprise outage during a minor PKI maintenance?',
          a: 'With `OCSP: Required`, ClearPass must receive a real-time signed `Good` OCSP response over HTTP/80 for every authentication (until the response cache expires). If the OCSP responder reboots, hits firewall blocks, or stalls, ClearPass fails closed—blocking all corporate wired and wireless logins. Selecting **`Required (CRL fallback)`** enforces OCSP first while gracefully verifying against a locally cached CRL during OCSP disruptions.',
          difficulty: 'Principal'
        },
        {
          q: 'What is the single most common mistake engineers make when rotating an expired ClearPass RADIUS Server Certificate (for 802.1X PEAP/EAP-TLS)?',
          a: 'Installing a RADIUS certificate signed by a new Root/Intermediate CA onto ClearPass BEFORE pushing that new CA into endpoint Windows/macOS MDM trust profiles and explicit RADIUS server validation lists (`Validate server certificate`). Endpoints immediately reject ClearPass’s Server Hello before client authentication even starts.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Harden EAP-TLS OCSP + CRL Fallback & Trust List CA Validation',
        objectives: [
          'Configure `Required (CRL fallback)` and verify `Usage: EAP` on Root + Intermediate CAs.',
          'Correlate `Access Tracker` failure codes for OCSP timeout vs missing Intermediate CA.'
        ],
        steps: [
          'In a ClearPass lab VM, clone the default `[EAP TLS]` method and configure `Verify Certificate using OCSP = Required (CRL fallback)`.',
          'Inspect `Administration > Certificates > Trust List` and verify both Root and Intermediate CA have `Usage: EAP` enabled.',
          'Confirm AD/Endpoints Authorization Sources are attached to the EAP-TLS service and verify a test `Access Tracker` accept record.'
        ]
      },
      references: [
        {
          label: 'ClearPass Policy Manager EAP-TLS & OCSP Configuration Guide',
          url: 'https://arubanetworking.hpe.com/techdocs/ClearPass/6.11/PolicyManager/Content/CPPM_UserGuide/Auth/AuthMethod_eap-tls.htm'
        },
        {
          label: 'ClearPass Access Tracker Session Details & Troubleshooting',
          url: 'https://arubanetworking.hpe.com/techdocs/ClearPass/6.11/PolicyManager/Content/CPPM_UserGuide/Monitoring/session_details.htm'
        },
        {
          label: 'RFC 6960: Online Certificate Status Protocol (OCSP)',
          url: 'https://datatracker.ietf.org/doc/html/rfc6960'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 20. aruba-clearpass-ubt-dynamic-seg
  // ---------------------------------------------------------------------------
  addTopic(
    aruba,
    arubaClearpassCat,
    subArubaCppmPolicy,
    {
      id: 'aruba-clearpass-ubt-dynamic-seg',
      title: 'Aruba Dynamic Segmentation & User-Based Tunneling (GRE/PAPI) from CX Switch to Gateway, Role Enforcement & MTU',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Tunnel untrusted wired ports from AOS-CX switches over PAPI/GRE (`UBT`) to Aruba Mobility Gateways for identical wired/wireless ClearPass role enforcement while guarding underlay MTU.',
      tags: ['Aruba', 'Dynamic Segmentation', 'UBT', 'User-Based Tunneling', 'PAPI 8211', 'GRE 47', 'ClearPass', 'AOS-CX'],
      overview: 'Aruba **Dynamic Segmentation** eliminates VLAN sprawl across campus wiring closets by pairing **AOS-CX switches**, **ClearPass Policy Manager**, and **Aruba Mobility Gateways** (AOS-8/AOS-10). After ClearPass authenticates a wired endpoint, it assigns an **`Aruba-User-Role`** (local switch Downloadable User Role **DUR** OR tunneled **User-Based Tunneling `UBT`**): UBT uses **PAPI (`UDP/8211`)** for control-plane bootstrap and **GRE (`IP Protocol 47`)** to encapsulate user frames straight from the switch into the Gateway’s stateful Policy Enforcement Firewall (PEF)—requiring strict **MTU >=1540+ bytes** across every campus hop.',
      keyConcepts: [
        {
          term: 'Local Switching (DUR) vs User-Based Tunneling (UBT)',
          detail: 'In **Local Mode (DUR)**, ClearPass pushes a Downloadable User Role via HTTPS (`port 443`) to the AOS-CX switch, which switches traffic locally using stateless ACLs (`port-access role`). In **UBT Mode**, the switch encapsulates client L2 frames inside GRE tunnels directly to an Aruba Gateway cluster—giving wired IoT/guest/BYOD traffic full stateful L7 DPI firewalling, identical wireless/wired roles, and zero closet VLAN plumbing!'
        },
        {
          term: 'UBT Control Plane (PAPI UDP/8211) & Data Plane (GRE Proto 47)',
          detail: 'The AOS-CX switch uses **`ubt-source-interface`** (typically Loopback0 in `vrf default`) to register with Primary and Backup Gateways over **PAPI (`UDP/8211`)**. Once an endpoint authenticates and receives a UBT role (`gateway-role <name>` + `ubt-gateway-zone`), the switch builds a dedicated per-user/per-VLAN **GRE tunnel (`IP Proto 47`)** carrying user traffic to the active Gateway bucket.'
        },
        {
          term: 'ClearPass Enforcement: `Aruba-User-Role` vs `ubt-gateway-role`',
          detail: 'ClearPass returns `Aruba-User-Role = <cx-local-ubt-role>` (e.g., `ubt-iot-camera`) configured on the AOS-CX switch (or delivered via DUR) pointing to **`gateway-role <gw-pef-role>`** on the Mobility Gateway. If the local switch role name or Gateway PEF role name mismatches by a single character, UBT drops the user into `deny-all` or `logon`!'
        },
        {
          term: 'Campus Underlay MTU Overhead & Fragmentation Trap',
          detail: 'UBT GRE adds **24–28 bytes** (outer IP + GRE + optional sequence/key) on top of 1500-byte Ethernet + 802.1Q frames (`~1532–1550 bytes`). Every campus core, distribution, and gateway uplink between the CX switch `ubt-source-interface` and the Mobility Gateway MUST enable jumbo MTU (`>=1578` or `9198` bytes), or UBT silently drops full-sized TLS/SMB frames!'
        }
      ],
      architectureDetails: [
        'Hybrid Local + Tunneled Campus Best Practice (Never Tunnel Everything Blindly!): Tunneling high-bandwidth corporate wired desktops, CAD workstations, and backup servers through Mobility Gateways saturates gateway throughput unnecessarily. Best practice: keep trusted **Corporate Workstations** locally switched with ClearPass **DUR** (`Colorless Ports` + local VLAN/ACLs), and use **UBT** selectively for **IoT devices (cameras, HVAC, badges), Guest ports, and untrusted contractors** requiring Gateway L7 PEF inspection.',
        'Gateway Cluster High Availability & Bucket Rebalancing (`AOS-10` / `AOS-8`): AOS-CX UBT points to `primary-controller` and `backup-controller` (or an AOS-10 Gateway Cluster VIP / Aruba Central orchestration), hashing endpoints across active gateways into standby/active buckets. Ensure campus routing preserves symmetric reachability from every switch `ubt-source-interface` Loopback to ALL Gateway cluster members.',
        'Preconditions Before Enabling UBT on AOS-CX Access Switches: Confirm `>=1600` (ideally `9198`) IP MTU end-to-end across access-to-core-to-gateway uplinks (`ping <gw-ip> source <lo0> datagram-size 1600 do-not-fragment`); verify campus ACLs/firewalls permit **PAPI (`UDP/8211`)** and **GRE (`IP Protocol 47`)** bidirectionally; pre-create matching PEF `user-role` policies on the Mobility Gateway; and ensure switch-to-ClearPass `HTTPS (443)` & `RADIUS (1812/2083)` + `CoA (3799)` work cleanly.',
        'Operational Risk Warning: Enabling `ubt` on an access port VLAN or pushing a ClearPass `UBT` role when `UDP/8211` or `GRE Proto 47` is blocked by a core ACL/firewall—or when core links are stuck at `1500` MTU—allows endpoints to show **`Authenticated` in ClearPass Access Tracker yet have broken TCP/TLS data delivery** (`ping` works, HTTPS fails!).',
        'Deterministic Rollback Procedure: (1) Because UBT is role-driven per authenticated user/device in ClearPass, you can instantly bypass UBT for a broken device group without touching switch configs by changing the ClearPass Enforcement Profile from `ubt-iot-role` back to a locally switched `DUR` / `Aruba-User-Role` and issuing a **RADIUS CoA** (`Session Bounce / Reauth`); (2) At the switch tier, revert `no ubt zone <name>` or `checkpoint rollback PRE_UBT` to restore local VLAN switching.'
      ],
      cliConfigs: [
        {
          title: 'Configure AOS-CX UBT Zone, Local UBT Role & Port-Access Onboarding',
          platform: 'AOS-CX 10.14 / 10.15 (Access Switch)',
          code: `! 1. Define UBT Source Interface (Loopback) & Zone pointing to Gateway Cluster
ubt-client-vlan 1099
ubt zone CAMPUS-UBT vrf default
  primary-controller ip 10.255.10.11
  backup-controller ip 10.255.10.12
  ubt-source-interface loopback 0
  enable
exit

! 2. Define Local Switch Role instructing AOS-CX to tunnel matching ClearPass users to Gateway Role
port-access role UBT-IOT-CAMERA
  ubt-gateway-zone CAMPUS-UBT
  ubt-gateway-role gw-iot-camera
exit

! 3. Enable 802.1X + MAC-Auth on Colorless Access Port (Jumbo MTU >=9198 on uplinks!)
interface 1/1/10
  no shutdown
  aaa authentication port-access client-limit 4
  aaa authentication port-access dot1x-authenticator enable
  aaa authentication port-access mac-auth enable
exit`
        },
        {
          title: 'Verify UBT Control-Plane (PAPI), GRE Tunnels, Client Roles & Path MTU (Read-Only)',
          platform: 'AOS-CX CLI & Mobility Gateway CLI',
          code: `! --- AOS-CX Switch Diagnostics ---
show ubt zone CAMPUS-UBT
show ubt users
show port-access clients
show port-access role UBT-IOT-CAMERA

! Verify end-to-end Jumbo MTU for GRE overhead before troubleshooting app drops
ping 10.255.10.11 source 10.255.0.21 datagram-size 1600 do-not-fragment

! --- Aruba Mobility Gateway Diagnostics ---
! show user-table
! show datapath ubt-user-table
! show papi stats`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show ubt zone CAMPUS-UBT` reports `Status: Up`, `Primary Controller: 10.255.10.11 (Bootstrap: Success)` via PAPI UDP/8211. `show ubt users` displays authenticated IP camera MAC mapped to `Role: UBT-IOT-CAMERA`, `Gateway Role: gw-iot-camera`, and `Tunnel State: Up` (GRE Proto 47), while `ping ... datagram-size 1600 do-not-fragment` succeeds with zero fragmentation.',
      comparisonTable: {
        title: 'Aruba Dynamic Segmentation: Local DUR vs User-Based Tunneling (UBT)',
        headers: ['Attribute', 'Local Switching (ClearPass DUR)', 'User-Based Tunneling (UBT)', 'Architect Selection Rule'],
        rows: [
          ['Data Plane Path', 'Switched locally at access switch', 'Encapsulated in GRE (Proto 47) to Gateway', 'Local DUR for Corp PCs; UBT for IoT/Guest'],
          ['Control Plane Protocols', 'RADIUS (1812) / RadSec + HTTPS DUR download', 'RADIUS + PAPI (`UDP/8211`) to Gateway', 'UBT needs PAPI + GRE permitted through core'],
          ['Policy Depth', 'Stateless L2–L4 switch ACLs (`port-access`)', 'Full Stateful PEF L7 DPI firewall on Gateway', 'Use UBT where L7 AppRF/stateful policy needed'],
          ['Campus Underlay MTU', 'Standard 1500B sufficient', 'Requires `>=1560–9198B` jumbo MTU across path', '1500B core links break UBT TLS/SMB packets!']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ClearPass Access Tracker shows `ACCEPT` returning `UBT-IOT-CAMERA`, yet `show ubt users` on the CX switch shows `Tunnel State: Down` / `Bootstrap Failed`.',
          causes: [
            'Core ACL or firewall blocks **PAPI (`UDP/8211`)** or **GRE (`IP Protocol 47`)** between the switch `ubt-source-interface` (`loopback 0`) and the Gateway IP.',
            'Or `ubt-gateway-role gw-iot-camera` does not exist by exact name inside the Mobility Gateway PEF configuration.'
          ],
          resolution: [
            'Run `show ubt zone CAMPUS-UBT` to check PAPI bootstrap state and verify `UDP/8211` + `GRE 47` reachability.',
            'Verify exact case-sensitive match between switch `ubt-gateway-role` and Gateway `user-role` (`show rights`).'
          ]
        },
        {
          symptom: 'UBT clients get DHCP and reply to small ICMP pings, yet HTTPS/SMB/video streams stall across the GRE tunnel.',
          causes: [
            'One or more campus core/distribution L3 links along the switch-to-gateway path have `1500` IP MTU instead of jumbo (`>=1600`/`9198`), dropping GRE-encapsulated 1500B packets (`DF=1`).',
            'Intermediate firewall blocks `ICMP Fragmentation Needed` (Type 3 Code 4).'
          ],
          resolution: [
            'Test jumbo path cleanly with `ping <gw-ip> source <lo0> datagram-size 1600 do-not-fragment`.',
            'Raise physical/SVI MTU to `9198` on campus transit links (or clamp TCP MSS `1380` on Gateway firewall).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does HPE Aruba recommend pairing Local ClearPass Downloadable User Roles (DUR) for corporate PCs with User-Based Tunneling (UBT) for IoT/Guests instead of tunneling 100% of wired ports?',
          a: 'Tunneling every high-throughput desktop, engineering workstation, and local print job through Mobility Gateways creates an unnecessary bandwidth hairpin and Gateway CPU/throughput bottleneck. Keeping trusted corporate desktops locally switched via **DUR** scales wire-rate ASIC forwarding, while reserving **UBT** (`GRE/PAPI`) for untrusted IoT, medical, and guest ports needing stateful L7 PEF inspection and zero closet VLAN sprawl.',
          difficulty: 'Principal'
        },
        {
          q: 'A UBT-tunneled wired camera shows `Authenticated` in ClearPass and succeeds with `ping`, yet RTSP video and HTTPS management fail. What is the first underlay verification command you run on AOS-CX?',
          a: 'Run an unfragmented jumbo ping (`ping <gateway-ip> source <ubt-source-lo> datagram-size 1600 do-not-fragment`) to verify GRE encapsulation headroom across every campus core link. UBT GRE adds 24–28 bytes to 1500-byte frames, so a single 1500-byte L3 transit link silently drops full-MTU TLS/video packets while small pings pass.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Commission AOS-CX UBT Role, PAPI/GRE Verification & Jumbo MTU Check',
        objectives: [
          'Verify PAPI (`UDP/8211`) bootstrap and GRE (`Proto 47`) tunnel state via `show ubt zone` and `show ubt users`.',
          'Confirm ClearPass `Aruba-User-Role` / `ubt-gateway-role` alignment and unfragmented `1600B` path MTU.'
        ],
        steps: [
          'Configure `ubt zone CAMPUS-UBT` and `port-access role UBT-IOT-CAMERA` on a lab AOS-CX switch pointing to a Gateway cluster.',
          'Validate `ping <gw-ip> source <lo0> datagram-size 1600 do-not-fragment` succeeds across campus transit links.',
          'Verify ClearPass returns `UBT-IOT-CAMERA` and inspect `show ubt users` + Gateway `show datapath ubt-user-table`, plus test instant CoA role rollback to local DUR.'
        ]
      },
      references: [
        {
          label: 'Aruba AOS-10 User-Based Tunneling (UBT) Design Guide',
          url: 'https://arubanetworking.hpe.com/techdocs/aos/aos10/design/roles/ubt/'
        },
        {
          label: 'Aruba Central Configuring UBT on AOS-CX Switches',
          url: 'https://arubanetworking.hpe.com/techdocs/central/latest/content/nms/aos-cx/cfg/conf-cx-ubt.htm'
        },
        {
          label: 'Aruba AOS-CX 10.13 Security & Dynamic Segmentation Guide',
          url: 'https://arubanetworking.hpe.com/techdocs/AOS-CX/10.13/PDF/security_6200-6300-6400.pdf'
        }
      ]
    },
    3
  );
})();
