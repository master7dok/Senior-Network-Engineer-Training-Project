/**
 * Batch 5D.3 Cisco ACI Expert Masterclass — Module H: VMM, Firewalls & Service Graphs (10 Topics)
 * - Category: aci-expert-masterclass (Cisco ACI Expert Masterclass, icon '🕸️')
 * - Subcategory: aci-vmm-firewalls-services (H. VMM, Firewalls and Service Graphs)
 * - Topic IDs: aci5d3-svc-*
 *
 * Reference Environment: EuroForge Precision Manufacturing GmbH (ACI_REFERENCE_ENVIRONMENT.md)
 * - DC-ALPHA (Pod 1): APIC-ALPHA-01/02/03 (OOB 10.250.0.11/.12/.13/24), ALPHA-LEAF-101..104 (Node 111..114, N9K-C93180YC-FX3),
 *   Border Leaves ALPHA-BL-105/106 (Node 115/116)
 * - Hypervisor Infrastructure: VCENTER-ALPHA-01 (10.250.10.20), VMM-DOM-VMWARE, AEP-VMWARE-ESX,
 *   VP-VMM-DYN (vlan 1100-1199 dynamic), IPG-VPC-ESX-LACP (Node 111/112 Eth1/20-21)
 * - Physical Infrastructure: PHYS-DOM-PROD, VP-PHYS-STATIC (vlan 101-120 static), AEP-PROD-SERVERS
 * - Firewall & ADC Services: FW-ALPHA-HA (10.10.250.10 / 00:50:56:fa:01:10), L3OUT-WAN-BGP (AS 65100 <-> 65500)
 * - Tenants: TEN-PRODUCTION (VRF-PROD, BD-WEB-101..BD-ERP-104, EPG-WEB/APP/DB/ERP-MFG)
 *
 * Governance notes:
 * - All CLI, moquery, acidiag, elam, and REST API excerpts are Simulated evidence (Device tested: 0).
 * - Zero real employer data, zero real credentials, 100% offline file:// compatible.
 */
(() => {
  'use strict';

  const vendors = (window.LEARNING_HUB && window.LEARNING_HUB.vendors) || [];
  const cisco = vendors.find((v) => v.id === 'cisco');

  const ensureCategory = (vendor, catDef) => {
    if (!vendor) return null;
    let cat = vendor.categories.find((c) => c.id === catDef.id);
    if (!cat) {
      cat = { ...catDef, subcategories: [] };
      vendor.categories.push(cat);
    }
    return cat;
  };

  const ensureSubcategory = (vendor, catDef, subDef) => {
    const cat = ensureCategory(vendor, catDef);
    if (!cat) return null;
    let sub = cat.subcategories.find((s) => s.id === subDef.id);
    if (!sub) {
      sub = { ...subDef, topics: [] };
      cat.subcategories.push(sub);
    }
    return sub;
  };

  const addTopic = (vendor, catDef, subDef, topic, hours = 2.0) => {
    const sub = ensureSubcategory(vendor, catDef, subDef);
    if (!sub) return;
    if (!sub.topics.some((t) => t.id === topic.id)) {
      sub.topics.push(topic);
      if (typeof vendor.estimatedHours === 'number') vendor.estimatedHours += hours;
    }
  };

  const CAT = {
    id: 'aci-expert-masterclass',
    name: 'Cisco ACI Expert Masterclass',
    icon: '🕸️',
    summary: 'Production-grade Cisco Application Centric Infrastructure (ACI) architecture, APIC 6.0(x) object model, leaf-spine iVXLAN forwarding, COOP/IS-IS/MP-BGP control plane, tenant microsegmentation, L3Out routing, VMM integration, PBR service graphs, Multi-Pod/Multi-Site NDO, and Catalyst-to-ACI migration engineering.'
  };

  const SUB_SVC = {
    id: 'aci-vmm-firewalls-services',
    name: 'H. VMM, Firewalls and Service Graphs',
    summary: 'VMware vCenter VMM integration, dynamic VLAN pool allocation and resolution immediacy, ESXi vSwitch teaming and vMotion mobility, Physical vs VMM coexistence, Two-VRF routed firewall insertion vs unmanaged Service Graph PBR, stateful cluster symmetry, F5 BIG-IP ADC patterns, Palo Alto/Fortinet dynamic connectors, and VMM/PBR incident troubleshooting.'
  };

  const PLAT = 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence';

  const REFS = {
    aciVmm60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/virtualization/cisco-apic-and-vmware-vcenter-integration-guide-60x.html',
    aciVmm52: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/5x/virtualization/cisco-apic-and-vmware-vcenter-integration-guide-52x.html',
    aciL4L7Config60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l4-l7-services-configuration/cisco-apic-layer-4-to-layer-7-services-deployment-guide-60x.html',
    aciPbrWp: 'https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-aci-policy-based-redirect-service-graph-design-white-paper.html',
    aciTshoot60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/troubleshooting/cisco-aci-troubleshooting-guide-60x.html',
    aciAccessOverview: 'https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/213936-aci-access-policies-overview.html',
    aciAdcDesignWp: 'https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-739224.html',
    aciFaultsAll: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/all/aci-faults-and-error-messages-reference/cisco-aci-faults-and-system-messages-reference.html',
    panAciPlugin: 'https://docs.paloaltonetworks.com/vm-series/10-2/vm-series-deployment/set-up-the-vm-series-firewall-on-cisco-aci/vmware-vcenter-and-cisco-aci-integration',
    fortiSdnAci: 'https://docs.fortinet.com/document/fortigate/7.4.0/administration-guide/793136/cisco-aci-sdn-connector'
  };

  // =========================================================================
  // 1. aci5d3-svc-vmware-vmm-domain-integration
  // =========================================================================
  addTopic(cisco, CAT, SUB_SVC, {
    id: 'aci5d3-svc-vmware-vmm-domain-integration',
    title: 'VMware vCenter VMM Integration: VCENTER-ALPHA-01, Credentials/TLS & DVS Lifecycle',
    level: 'Intermediate',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Integrate EuroForge VCENTER-ALPHA-01 (10.250.10.20) with APIC-ALPHA-01 via VMM-DOM-VMWARE, establishing TLS trust, least-privilege vCenter RBAC credentials, and automated VMware Distributed Virtual Switch (DVS) lifecycle boundaries.',
    tags: ['VMM', 'vCenter', 'VMware DVS', 'vmmDomP', 'TLS', 'VMM-DOM-VMWARE'],
    overview: 'Virtual Machine Manager (VMM) integration allows Cisco APIC (`APIC-ALPHA-01/02/03`) to orchestrate virtual networking directly on **VMware vCenter (`VCENTER-ALPHA-01`, `10.250.10.20`)** without manual portgroup trunking by virtualization administrators. When `VMM-DOM-VMWARE` (`vmmDomP`) connects to `vmmCtrlrP` (`VCENTER-ALPHA-01`), APIC creates and owns a **VMware Distributed Virtual Switch (DVS)** in the target vCenter Datacenter, binds it to `VP-VMM-DYN` (`vlan 1100-1199 dynamic`) via `AEP-VMWARE-ESX`, and automatically creates a DVS portgroup whenever an EPG (`EPG-APP`) attaches to `VMM-DOM-VMWARE`. Conversely, a **Physical Domain (`PHYS-DOM-PROD`)** leaves virtual switch portgroups entirely manual on vSphere.',
    keyConcepts: [
      { term: 'VMM Control Plane (`vmmDomP`, `vmmCtrlrP`, `vmmUsrAccP`)', detail: 'Under `vmmp-VMware`, `VMM-DOM-VMWARE` defines the DVS name, `vSwitchPolCont` (CDP/LLDP/LACP/MTU), and `VP-VMM-DYN` VLAN namespace. Its child `vmmCtrlrP` points to `VCENTER-ALPHA-01` (`10.250.10.20`) and references `vmmUsrAccP`—a dedicated service account with scoped vCenter Distributed Switch, Network, and Host inventory privileges rather than full `Administrator@vsphere.local`.' },
      { term: 'APIC-to-vCenter Reachability & TLS Certificate Trust', detail: 'The APIC controller hosting the active `vmm` shard communicates with `VCENTER-ALPHA-01` over **HTTPS (`TCP/443`)** via the APIC OOB management interface (`10.250.0.11..13`) or In-Band management EPG (depending on `mgmtIp` routing). Production deployments should import and verify the vCenter CA certificate / thumbprint (`vmmCtrlrP` SSL validation) rather than leaving strict certificate checks permanently bypassed—noting that APIC `5.2(x)`/`6.0(x)` and vSphere `7.0`/`8.0` require aligned TLS 1.2/1.3 cipher suites.' },
      { term: 'DVS Lifecycle Ownership vs Virtualization Admin Scope', detail: 'APIC owns DVS creation, `dvsUplink` count, MTU, discovery protocol (`LLDP`/`CDP`), and EPG portgroups (`TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP`). vCenter administrators retain responsibility for adding ESXi hosts to the APIC-created DVS, assigning physical `vmnic` adapters to uplinks, and placing VMs/VMkernel interfaces onto portgroups.' },
      { term: 'Release & Multi-vCenter Caveats', detail: 'Verify exact vCenter/ESXi interoperability in the Cisco ACI Virtualization Compatibility Matrix for APIC `6.0(x)` vs `5.2(x)`. When multiple vCenters share **Enhanced Link Mode (ELM)** or a single fabric manages two vCenters, give each `vmmDomP` a unique DVS name to prevent DVS UUID or portgroup naming collisions; also avoid deleting an active `vmmDomP` while ESXi VMkernel (`vmk0`/vMotion/vSAN) ports reside on that DVS.' }
    ],
    architectureDetails: [
      {
        term: 'APIC-to-VCENTER-ALPHA-01 Control Plane & DVS Synchronization Flow',
        title: 'APIC-to-VCENTER-ALPHA-01 Control Plane & DVS Synchronization Flow',
        detail: 'EuroForge `DC-ALPHA` VMM Architecture:\n```\n[APIC-ALPHA-01/02/03] (vmm shard leader)\n   | HTTPS (TCP/443, OOB 10.250.0.11..13 -> 10.250.10.20)\n   v\n[VCENTER-ALPHA-01] ---> Pushes DVS "VMM-DOM-VMWARE" + Portgroup "TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP"\n   |\n[ESXi Hosts] (vmnic0/vmnic1 -> DVS Uplinks, LLDP/CDP Enabled)\n   | Physical 25G/10G Trunks (vPC) + OpFlex/APIC Policy Push\n[ALPHA-LEAF-101/102 (Node 111/112)] (AEP-VMWARE-ESX -> VP-VMM-DYN 1100-1199)\n```'
      },
      {
        term: 'vCenter DVS vs Physical Domain Responsibility Split',
        title: 'vCenter DVS vs Physical Domain Responsibility Split',
        detail: 'In `VMM-DOM-VMWARE`, binding `EPG-APP` to the VMM domain triggers APIC to call the vSphere API to create portgroup `TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP`, allocate a dynamic VLAN (e.g., `vlan-1102`) from `VP-VMM-DYN`, and push `compEpPD` state. In `PHYS-DOM-PROD`, APIC never contacts vCenter; network engineers manually declare static VLAN paths (`fvRsPathAtt`) and virtualization admins manually create matching VLAN portgroups.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm `APIC-ALPHA-01/02/03` OOB/In-Band reachability to `10.250.10.20:443`, verify vCenter Datacenter object name exact spelling (`DC-ALPHA`), validate NTP clock skew `< 60s` for TLS certs, and ensure `VP-VMM-DYN` (`1100-1199`) does not overlap `VP-PHYS-STATIC` (`101-120`). Operational Risk: Deleting `vmmCtrlrP` or detaching `VMM-DOM-VMWARE` from `EPG-APP` instructs vCenter to delete the live DVS portgroup—disconnecting all attached production VMs immediately.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture a pre-change APIC snapshot (`configExportP`) and export the vCenter DVS configuration backup (`.zip` via vSphere Client) before modifying `VMM-DOM-VMWARE` or `vSwitchPolCont`. If a DVS policy change (`LACP`/`MTU`) disrupts ESXi uplinks, revert the `vSwitchPolCont` MO via APIC rollback or restore the DVS backup in vCenter; never force-delete `vmmDomP` while VMs remain attached—migrate VMs to a temporary static/backup portgroup first.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect VMM Domain, vCenter Controller, and Discovered Hypervisors on APIC (Simulated evidence)',
        label: 'Inspect VMM Domain, vCenter Controller, and Discovered Hypervisors on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify VMM-DOM-VMWARE, VCENTER-ALPHA-01 controller status, and discovered ESXi hosts
moquery -c vmmDomP -f 'vmm.DomP.name=="VMM-DOM-VMWARE"'
moquery -c vmmCtrlrP -f 'vmm.CtrlrP.name=="VCENTER-ALPHA-01"'
moquery -c compHv -f 'comp.Hv.dn*"VMM-DOM-VMWARE"'
moquery -c compVm -f 'comp.Vm.dn*"VMM-DOM-VMWARE"'`
      },
      {
        title: 'REST API JSON Payload: Provision VMM-DOM-VMWARE and VCENTER-ALPHA-01 Controller (Simulated evidence)',
        label: 'REST API JSON Payload: Provision VMM-DOM-VMWARE and VCENTER-ALPHA-01 Controller (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! POST /api/node/mo/uni/vmmp-VMware/dom-VMM-DOM-VMWARE.json
{
  "vmmDomP": {
    "attributes": {
      "dn": "uni/vmmp-VMware/dom-VMM-DOM-VMWARE",
      "name": "VMM-DOM-VMWARE",
      "enfPref": "hw",
      "mode": "default"
    },
    "children": [
      { "infraRsVlanNs": { "attributes": { "tDn": "uni/infra/vlanns-[VP-VMM-DYN]-dynamic" } } },
      { "vmmUsrAccP": { "attributes": { "name": "svc-apic-vmm", "usr": "svc-apic-vmm@euroforge.local" } } },
      { "vmmCtrlrP": {
          "attributes": {
            "name": "VCENTER-ALPHA-01",
            "hostOrIp": "10.250.10.20",
            "rootContName": "DC-ALPHA",
            "dvsVersion": "unmanaged"
          },
          "children": [
            { "vmmRsAcc": { "attributes": { "tDn": "uni/vmmp-VMware/dom-VMM-DOM-VMWARE/usracc-svc-apic-vmm" } } }
          ]
      } }
    ]
  }
}`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `vmmCtrlrP` for `VCENTER-ALPHA-01` (`10.250.10.20`) reports `operSt: online` with `rootContName: DC-ALPHA`; `compHv` lists ESXi hosts connected to `VMM-DOM-VMWARE`, and `compVm` displays active VM inventory and vNIC-to-EPG bindings.',
    comparisonTable: {
      title: 'VMware VMM Domain vs Physical Domain vs Unmanaged Manual DVS',
      headers: ['Engineering Criterion', 'VMM Domain (VMM-DOM-VMWARE)', 'Physical Domain (PHYS-DOM-PROD)', 'Unmanaged Manual vSwitch / DVS'],
      rows: [
        ['Portgroup Creation', 'Automated by APIC via vCenter API', 'Manual in vCenter + static path in APIC', 'Manual on every ESXi host or DVS'],
        ['VLAN Allocation', 'Dynamic from VP-VMM-DYN (1100-1199)', 'Static per EPG from VP-PHYS-STATIC (101-120)', 'Static manual trunking per switch/host'],
        ['vCenter Outage Impact', 'Existing DVS forwards; new EPG PG creation pauses', 'Zero impact (no APIC-to-vCenter API link)', 'Manual vSphere control only'],
        ['Microsegmentation (uSeg)', 'Supported (VM attribute / PVLAN policies)', 'Not supported via VM attributes', 'No ACI uSeg integration'],
        ['Operational Failure Blast Radius', 'Detaching VMM domain deletes live portgroup', 'Static path removal affects only bound leaf/port', 'Per-host manual config drift']
      ]
    },
    troubleshooting: [
      {
        symptom: 'APIC raises fault F0126 / F1230 on VCENTER-ALPHA-01 and VMM-DOM-VMWARE fails to push the DVS or sync VM inventory',
        causes: [
          'OOB/In-Band firewall or routing blocks HTTPS (`TCP/443`) from one or more APIC nodes (`10.250.0.11..13`) to `10.250.10.20`.',
          '`VCENTER-ALPHA-01` TLS certificate rotated or `rootContName` (`DC-ALPHA`) does not match the exact vCenter Datacenter name.'
        ],
        resolution: [
          'Verify HTTPS reachability from all three APIC nodes (`curl -kI https://10.250.10.20`) and check `vmmCtrlrP` `operStQual` / `faultInst` details.',
          'Confirm exact Datacenter name spelling in vSphere, re-verify `svc-apic-vmm` credentials/privileges, and refresh the vCenter TLS trust / thumbprint on `vmmCtrlrP`.'
        ]
      },
      {
        symptom: 'DVS appears in VCENTER-ALPHA-01, but ESXi host uplinks report "Link Down" or APIC shows zero `compHv` adjacency',
        causes: [
          'vSphere admin created the DVS via APIC but did not add ESXi hosts or assign `vmnic` adapters to the DVS uplink portgroup.',
          'APIC `vSwitchPolCont` discovery protocol (`LLDP`/`CDP`) conflicts with `IPG-VPC-ESX-LACP` on `Node 111/112`.'
        ],
        resolution: [
          'In vCenter, confirm ESXi hosts are added to `VMM-DOM-VMWARE` DVS and physical `vmnic` ports map to `dvsUplink` ports.',
          'Align `LLDP`/`CDP` state between `vSwitchPolCont` (`VMM-DOM-VMWARE`) and `IPG-VPC-ESX-LACP`, then verify `moquery -c lldpAdjEp` on `Node 111/112`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Onboarding VCENTER-ALPHA-01 into VMM-DOM-VMWARE and Verifying DVS Sync',
      objectives: [
        'Validate the fabric access chain `IFS-ESX-VPC` -> `IPG-VPC-ESX-LACP` -> `AEP-VMWARE-ESX` -> `VMM-DOM-VMWARE` -> `VP-VMM-DYN`.',
        'Verify APIC-to-vCenter controller connectivity (`vmmCtrlrP`) and `compHv`/`compVm` object discovery.'
      ],
      steps: [
        'Inspect `vmmDomP` and `vmmCtrlrP` on `APIC-ALPHA-01` via `moquery` to verify `10.250.10.20` online state and `VP-VMM-DYN` (`1100-1199`) linkage.',
        'Attach `VMM-DOM-VMWARE` to `EPG-APP` (`fvRsDomAtt`) and observe the generated `compEpPD` dynamic VLAN and vCenter portgroup `TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP`.',
        'Confirm `compHv` and `compVm` populate with ESXi host and VM vNIC metadata without faults (`F0467`/`F0126`).'
      ]
    },
    interviewQA: [
      {
        q: 'What does APIC actually manage versus what does the VMware administrator manage when integrating VCENTER-ALPHA-01 via VMM-DOM-VMWARE?',
        a: 'B1-B2: APIC creates and owns the Distributed Virtual Switch (DVS) and EPG portgroups in vCenter, while the VMware admin adds ESXi hosts, maps physical vmnics, and attaches VMs to those portgroups. Senior Detail: Through `vmmCtrlrP` (`10.250.10.20`), APIC pushes DVS uplinks, MTU, discovery protocol (`LLDP`/`CDP`), LACP/teaming policies (`vSwitchPolCont`), and dynamic VLAN portgroups (`TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP`) from `VP-VMM-DYN`. vSphere admins must never manually edit APIC-owned portgroup VLAN IDs in vCenter because APIC inventory reconciliation overwrites manual changes. Follow-up: What happens if `APIC-ALPHA-01/02/03` goes offline? Existing VMs keep switching through the DVS normally, though new EPG portgroup provisioning pauses until APIC quorum returns.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why must all three APIC nodes (APIC-ALPHA-01/02/03) have HTTPS reachability to VCENTER-ALPHA-01, not just APIC-ALPHA-01?',
        a: 'B1-B2: Because the VMM manager process is sharded across the APIC cluster and can fail over to any controller during maintenance or node loss. Senior Detail: In a 3-node cluster, if `APIC-ALPHA-01` holds the `vmm` shard leader today and reboots during an upgrade, `APIC-ALPHA-02` or `APIC-ALPHA-03` assumes ownership of `VCENTER-ALPHA-01` (`10.250.10.20:443`). If firewall ACLs on the management network only permitted `.11` and blocked `.12/.13`, VMM synchronization silently breaks on failover (`F0126`). Follow-up: Should vCenter use `Administrator@vsphere.local` for `vmmUsrAccP`? No—create a least-privilege service role scoped to Distributed Switch, Network, and Host inspection.',
        difficulty: 'Intermediate'
      },
      {
        q: 'What happens if an administrator deletes an EPG VMM domain association (`fvRsDomAtt`) or deletes `vmmCtrlrP` during production hours?',
        a: 'B1-B2: Removing `fvRsDomAtt` tells APIC to immediately delete the corresponding DVS portgroup in vCenter, severing connectivity for every VM attached to it; deleting `vmmCtrlrP` tears down VMM control and can orphan or purge DVS objects depending on workflow. Senior Detail: In EuroForge `DC-ALPHA`, detaching `VMM-DOM-VMWARE` from `EPG-APP` removes `compEpPD` and calls vCenter `DestroyNetwork` on `TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP` (or fails in vCenter if VMs are powered on, leaving APIC out-of-sync with fault `F0467`/`F1230`, or forcefully disconnects vNICs depending on version/workflow). Always migrate VMs off the portgroup before removing `fvRsDomAtt`, and verify DVS backups exist beforehand. Follow-up: Does `VMM-DOM-VMWARE` use static or dynamic VLAN pools? Dynamic (`VP-VMM-DYN`), though individual static overrides (`encap`) are possible with strict pool planning.',
        difficulty: 'Senior'
      },
      {
        q: 'EuroForge plans to deploy two vCenters in Enhanced Link Mode (ELM) sharing one ACI fabric. What DVS naming and VLAN pool architecture prevents cross-vCenter collisions?',
        a: 'B1-B2: Create a separate VMM Domain (`vmmDomP`) per vCenter with distinct DVS names and non-overlapping dynamic VLAN pools if they share the same physical leaf switches. Senior Detail: Even under ELM, each vCenter (`VCENTER-ALPHA-01`, `VCENTER-ALPHA-02`) maintains its own DVS inventory namespace, and APIC maps one `vmmDomP` cleanly to one DVS instance (`vmmDomP` name = DVS name). If ESXi hosts from both vCenters land on `Node 111/112` under the same `AEP-VMWARE-ESX`, overlapping VLAN pools would cause `vlanCktEp` collisions on the leaf ASIC—so either assign distinct dynamic sub-blocks (`1100-1149` vs `1150-1199`) or separate AEPs/leaf interfaces. Follow-up: Can one EPG attach to both VMM domains simultaneously? Yes—`EPG-APP` can bind both `VMM-DOM-VMWARE-01` and `VMM-DOM-VMWARE-02` to stretch cleanly across clusters.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC and VMware vCenter Integration Guide, Release 6.0(x)', url: REFS.aciVmm60 },
      { label: 'Cisco ACI Faults and System Messages Reference', url: REFS.aciFaultsAll }
    ]
  });

  // =========================================================================
  // 2. aci5d3-svc-vmm-vlan-portgroup-resolution
  // =========================================================================
  addTopic(cisco, CAT, SUB_SVC, {
    id: 'aci5d3-svc-vmm-vlan-portgroup-resolution',
    title: 'Dynamic VLAN Allocation (VP-VMM-DYN), Resolution Immediacy & Portgroup-to-EPG Mapping',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Engineer deterministic dynamic VLAN allocation from VP-VMM-DYN (1100-1199) for EuroForge VMM EPGs, contrasting Pre-Provision, Immediate, and On-Demand resolution immediacy alongside portgroup naming and uSeg PVLAN consumption.',
    tags: ['Dynamic VLAN', 'VP-VMM-DYN', 'Resolution Immediacy', 'Pre-Provision', 'On-Demand', 'Portgroup'],
    overview: 'Binding an EPG (`EPG-APP`) to `VMM-DOM-VMWARE` triggers two separate decisions in APIC: **(1) which VLAN ID** is allocated from `VP-VMM-DYN` (`1100-1199`) for the DVS portgroup, and **(2) when** that VLAN and its hardware `zoning-rule` TCAM entries are pushed to leaf switches (`Node 111/112`). That timing is governed by **Resolution Immediacy (`resImedcy`)**—`Pre-Provision`, `Immediate`, or `On-Demand`—and **Deployment Immediacy (`instrImedcy`)**. Choosing the wrong combination causes silent traffic blackholes during vMotion, unexpected dependency on LLDP/CDP discovery, or premature TCAM exhaustion.',
    keyConcepts: [
      { term: 'Dynamic VLAN Pool (`VP-VMM-DYN`, `allocMode: dynamic`)', detail: 'APIC automatically leases an unused VLAN ID from `VP-VMM-DYN` (`1100-1199`) per EPG-to-VMM binding (`compEpPD`) and programs it onto the vCenter DVS portgroup. Engineers can pin a specific VLAN via `encap` override (inside a static sub-block or carefully reserved range) when external troubleshooting tools expect a predictable tag, while remembering **uSeg EPGs** consume **two** VLANs (Primary + Isolated PVLAN) per EPG.' },
      { term: 'Resolution Immediacy: `Pre-Provision` vs `Immediate` vs `On-Demand`', detail: '`Pre-Provision` downloads VLANs and policies to **every leaf port linked to `AEP-VMWARE-ESX`** immediately—zero reliance on LLDP/CDP or active VMs. `Immediate` waits until APIC detects a hypervisor **LLDP/CDP adjacency** on a leaf port (`IFS-ESX-VPC`), then programs that leaf/vPC. `On-Demand` defers leaf VLAN/policy push until **both** LLDP/CDP adjacency exists **and** at least one VM is placed in the portgroup and learned by vCenter/leaf.' },
      { term: 'Deployment Immediacy (`Immediate` vs `On-Demand`)', detail: 'Distinct from Resolution Immediacy, `Deployment Immediacy` (`instrImedcy`) controls when **contract `zoning-rule` TCAM entries** are pushed to the leaf ASIC once the VLAN is resolved. Setting `Immediate` programs TCAM rules alongside the VLAN so the first packet after vMotion hits hardware permit rules instantly; `On-Demand` waits until an active endpoint IP/MAC is learned on that leaf.' },
      { term: 'Portgroup Naming, Security Flags & Microsegmentation Caveats', detail: 'Default DVS portgroup names follow `Tenant|AppProfile|EPG` (`TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP`), customizable via `delimiter` or `customEpgName` in APIC `4.2+/5.x/6.x`. Security flags (`Allow Promiscuous`, `Forged Transmits`, `MAC Changes`) default to `Reject` in VMM `vSwitchPolCont`—requiring explicit `Accept` overrides for nested hypervisors, HA VIPs (`CARP`/`VRRP`), or appliance clustering.' }
    ],
    architectureDetails: [
      {
        term: 'Policy Download Triggers Across Resolution Immediacy Modes',
        title: 'Policy Download Triggers Across Resolution Immediacy Modes',
        detail: 'When `ALPHA-LEAF-101/102` (`Node 111/112`) Receives Dynamic VLAN `1102` (`EPG-APP`):\n```\nEPG-APP + VMM-DOM-VMWARE (VP-VMM-DYN -> vlan-1102)\n  |\n  +-- Pre-Provision: Pushes vlan-1102 + BD-APP-102 to ALL leaves on AEP-VMWARE-ESX (no LLDP needed)\n  |\n  +-- Immediate:     Waits for ESXi LLDP/CDP on Node 111/112 Eth1/20-21 -> pushes vlan-1102\n  |\n  +-- On-Demand:     Waits for ESXi LLDP/CDP + active VM attached to PG in VCENTER-ALPHA-01\n```'
      },
      {
        term: 'Per-Leaf Local Significance Still Applies to VMM VLANs',
        title: 'Per-Leaf Local Significance Still Applies to VMM VLANs',
        detail: 'Although `VP-VMM-DYN` (`1100-1199`) gives `EPG-APP` a single dynamic VLAN (`vlan-1102`) across the `VMM-DOM-VMWARE` DVS (because vCenter DVS portgroups require one consistent VLAN ID per portgroup across ESXi hosts in that DVS), `Node 111` still treats `vlan-1102` on `Eth1/20` as a local encapsulation mapped to `BD-APP-102` (`vnid`)—unless **Per-Port VLAN** is enabled on the leaf.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm `VP-VMM-DYN` (`1100-1199`) has sufficient capacity (`2x` count for any planned uSeg EPGs) and never overlaps `VP-PHYS-STATIC` (`101-120`) or `Infra VLAN` (`3967`). Operational Risk: Setting `On-Demand` + `On-Demand` for latency-sensitive ERP VMs (`EPG-APP`) or deploying `Immediate` behind an intermediate blade switch that strips LLDP/CDP causes multi-second vMotion blackholes or complete leaf VLAN omission (`vlan-1102` missing in `show vlan extended`).'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Modifying `resImedcy` on `fvRsDomAtt` from `On-Demand` to `Immediate` or `Pre-Provision` is additive and non-disruptive, immediately pushing missing VLANs to attached leaves. Conversely, if changing `Pre-Provision` back to `On-Demand` drops traffic on a leaf whose LLDP/CDP adjacency is masked by a blade switch, immediately restore `resImedcy="pre-provision"` on `fvRsDomAtt` to re-program `vlanCktEp` across all `AEP-VMWARE-ESX` leaves within seconds.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect VMM Domain Attachment Immediacy, Dynamic VLAN Assignment & Leaf vlanCktEp (Simulated evidence)',
        label: 'Inspect VMM Domain Attachment Immediacy, Dynamic VLAN Assignment & Leaf vlanCktEp (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify fvRsDomAtt immediacy settings and allocated dynamic VLANs on APIC-ALPHA-01
moquery -c fvRsDomAtt -f 'fv.RsDomAtt.tDn*"VMM-DOM-VMWARE"'
moquery -c fvnsEncapBlk -f 'fvns.EncapBlk.dn*"VP-VMM-DYN"'
moquery -c compEpPD -f 'comp.EpPD.epgPKey*"EPG-APP"'
moquery -c vlanCktEp -f 'vlan.CktEp.epgDn*"EPG-APP"'`
      },
      {
        title: 'Verify Dynamic VLAN Programming & Endpoint Binding on ALPHA-LEAF-101 (Simulated evidence)',
        label: 'Verify Dynamic VLAN Programming & Endpoint Binding on ALPHA-LEAF-101 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Check dynamic encap vlan-1102 on Node 111 Eth1/20 and EPG-APP endpoint table
show vlan extended | grep -E "1102|EPG-APP"
show interface ethernet 1/20 switchport
show endpoint vlan 1102
show zoning-rule scope 2818049 | grep -E "10938|10939"`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `compEpPD` confirms `EPG-APP` (`TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP`) is assigned dynamic `vlan-1102` from `VP-VMM-DYN`; on `Node 111`, `show vlan extended` shows `vlan-1102` mapped to `BD-APP-102` and `Eth1/20`, and `show endpoint vlan 1102` lists active VM MAC/IP entries.',
    comparisonTable: {
      title: 'ACI VMM Resolution Immediacy: Pre-Provision vs Immediate vs On-Demand',
      headers: ['Parameter', 'Pre-Provision', 'Immediate', 'On-Demand'],
      rows: [
        ['Leaf VLAN Push Trigger', 'AEP-to-Port binding exists (always pushed)', 'Hypervisor LLDP/CDP adjacency detected on port', 'LLDP/CDP adjacency + active VM in portgroup'],
        ['LLDP/CDP Dependency', 'None (works behind UCS FI / blade switches)', 'Mandatory on ESXi vmnic & leaf IPG', 'Mandatory + vCenter inventory VM sync'],
        ['vMotion First-Packet Readiness', 'Fastest (target leaf pre-programmed)', 'Fast (if target host already LLDP-adjacent)', 'Slowest if target leaf had 0 VMs in that EPG'],
        ['Leaf VLAN & TCAM Footprint', 'Highest (all AEP leaves carry all EPG VLANs)', 'Medium (only leaves with connected ESXi hosts)', 'Lowest (only leaves actively hosting VM EPGs)'],
        ['Recommended EuroForge Use Case', 'Blade chassis / stripped LLDP or strict SLA', 'Standard DC-ALPHA ESXi vPC racks (default)', 'High-scale multi-tenant clusters near VLAN limits']
      ]
    },
    troubleshooting: [
      {
        symptom: 'VM in EPG-APP has valid portgroup TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP in vCenter, but pings to Anycast Gateway 10.102.1.1 fail completely',
        causes: [
          '`fvRsDomAtt` uses `Immediate` or `On-Demand`, but `LLDP`/`CDP` is disabled on the leaf `IPG-VPC-ESX-LACP` or ESXi `vmnic` (or stripped by an intermediate switch), so `vlan-1102` was never pushed to `Node 111`.',
          'VMware vCenter portgroup has `Forged Transmits` or `MAC Changes` rejected for a nested/clustered VM MAC.'
        ],
        resolution: [
          'Run `show vlan extended` on `Node 111/112` to confirm `vlan-1102` is programmed; check `show lldp neighbors` for `vmnic` detection.',
          'Enable `LLDP` (`Rx/Tx`) on `IPG-VPC-ESX-LACP` and `VMM-DOM-VMWARE` `vSwitchPolCont` (or switch `fvRsDomAtt` to `Pre-Provision` if intermediate hardware blocks LLDP).'
        ]
      },
      {
        symptom: 'APIC raises fault F0467 (vlan-comp-err / encap-exhausted) when attaching a new uSeg EPG to VMM-DOM-VMWARE',
        causes: [
          '`VP-VMM-DYN` (`1100-1199`, 100 VLANs) is exhausted because uSeg EPGs consume Primary + Isolated PVLAN pairs.',
          'An engineer statically pinned an `encap` inside `VP-VMM-DYN` that collided with a dynamic allocation or `VP-PHYS-STATIC`.'
        ],
        resolution: [
          'Audit allocated VLANs via `moquery -c compEpPD` and `moquery -c vlanCktEp` to calculate remaining capacity in `VP-VMM-DYN`.',
          'Expand `VP-VMM-DYN` with a clean non-overlapping dynamic block (e.g., `1200-1399`) and move any statically pinned VLANs to a dedicated static block.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Comparing Resolution Immediacy Modes and Dynamic VLAN State on Node 111',
      objectives: [
        'Trace dynamic VLAN allocation from `VP-VMM-DYN` (`1100-1199`) through `compEpPD` down to `Node 111` `show vlan extended`.',
        'Observe how `On-Demand` vs `Pre-Provision` changes leaf `vlanCktEp` presence when zero VMs are powered on.'
      ],
      steps: [
        'Query `fvRsDomAtt` for `EPG-APP` (`VMM-DOM-VMWARE`) and record current `resImedcy` and `instrImedcy` values.',
        'Check `show vlan extended` on `Node 111` and `Node 113` (a leaf without ESXi hosts on `AEP-VMWARE-ESX` vs a leaf with ESXi hosts).',
        'Simulate toggling `resImedcy` between `immediate` and `pre-provision` and verify `vlan-1102` lifecycle in `moquery -c vlanCktEp`.'
      ]
    },
    interviewQA: [
      {
        q: 'Explain the difference between Resolution Immediacy and Deployment Immediacy on a VMM domain association (`fvRsDomAtt`).',
        a: 'B1-B2: Resolution Immediacy controls when the leaf downloads the VLAN and EPG/BD plumbing, while Deployment Immediacy controls when contract `zoning-rule` TCAM entries are programmed in hardware. Senior Detail: With `Resolution = Immediate`, APIC waits for ESXi LLDP/CDP adjacency on `Node 111/112` `Eth1/20-21` before pushing `vlan-1102` and `BD-APP-102`. With `Deployment = On-Demand`, even after `vlan-1102` is resolved, APIC withholds contract TCAM rules until an endpoint actually appears on that leaf. For production `EPG-APP` vMotion, `Resolution = Immediate` (or `Pre-Provision`) paired with `Deployment = Immediate` avoids first-packet TCAM programming delays. Follow-up: What happens if you set `Resolution = On-Demand` and `Deployment = Immediate`? Policy TCAM waits until Resolution occurs (LLDP + active VM), then programs immediately at that moment.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why does `Immediate` Resolution Immediacy fail silently when ESXi hosts sit behind Cisco UCS Fabric Interconnects or legacy blade switches?',
        a: 'B1-B2: Because `Immediate` requires APIC to see LLDP or CDP directly from the ESXi hypervisor on the leaf port, and UCS FIs or non-transparent blade switches terminate or rewrite LLDP/CDP frames. Senior Detail: `Node 111` sees the UCS FI’s LLDP neighbor ID rather than `ESXi-Host-01` (`compHv` `vmnic`), so APIC never matches the hypervisor adjacency to `IFS-ESX-VPC` and never pushes `vlan-1102` down to the leaf! In UCS blade or pass-through-less blade topologies, architects must use `Pre-Provision` resolution immediacy (or enable UCS LLDP passthrough where supported). Follow-up: How can you verify whether `Node 111` is seeing ESXi directly? Run `show lldp neighbors` on the leaf and compare the Chassis ID against `moquery -c compHv`.',
        difficulty: 'Intermediate'
      },
      {
        q: 'How do ACI uSeg EPGs affect dynamic VLAN capacity inside VP-VMM-DYN compared to standard VMM EPGs?',
        a: 'B1-B2: Standard VMM EPGs consume one dynamic VLAN per EPG, whereas uSeg EPGs require Private VLAN (PVLAN) isolation on the DVS and consume two dynamic VLANs (Primary + Isolated) per uSeg EPG. Senior Detail: To enforce microsegmentation inside `BD-APP-102` between VMs sharing the same IP subnet without letting them bypass leaf TCAM via local DVS L2 switching, APIC programs the DVS portgroup as a PVLAN Isolated portgroup (`Isolated` VLAN -> forced up to `ALPHA-LEAF-101` -> leaf swaps VLAN/reflects via `proxy-arp`/contract). That doubles `VP-VMM-DYN` consumption (`100` VLANs = max `50` uSeg EPGs) and halves leaf per-port VLAN scale if not planned ahead. Follow-up: What is an alternative to PVLAN uSeg in APIC `5.x/6.x`? Endpoint Security Groups (ESGs) with Intra-EPG Isolation or Tag/IP selectors.',
        difficulty: 'Senior'
      },
      {
        q: 'Your EuroForge security team asks for a predictable VLAN ID (e.g., VLAN 1102) on VMM-DOM-VMWARE for SPAN/packet-capture correlation without losing VMM portgroup automation. How do you design it safely?',
        a: 'B1-B2: Assign a dedicated static sub-block inside or alongside the VMM pool and specify a static `encap` (`vlan-1102`) on `fvRsDomAtt` rather than letting APIC pick randomly from the dynamic range. Senior Detail: In APIC, `fvnsEncapBlk` supports mixing a `static` allocation block (say `1100-1119`) and a `dynamic` allocation block (`1120-1199`) inside `VP-VMM-DYN` (depending on APIC workflow—`Static` block in a Dynamic pool is explicitly supported for static `encap` overrides under `fvRsDomAtt`). That guarantees `EPG-APP` always gets `vlan-1102` in `VCENTER-ALPHA-01` while preventing the dynamic allocator from ever handing `1102` to another EPG. Follow-up: What happens if you specify `encap vlan-1102` inside a purely `dynamic` block? APIC rejects it or risks pool conflict faults (`F0467`).',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC and VMware vCenter Integration Guide, Release 6.0(x)', url: REFS.aciVmm60 },
      { label: 'Cisco ACI Access Policies Overview', url: REFS.aciAccessOverview }
    ]
  });

  // =========================================================================
  // 3. aci5d3-svc-esxi-uplinks-teaming-mobility
  // =========================================================================
  addTopic(cisco, CAT, SUB_SVC, {
    id: 'aci5d3-svc-esxi-uplinks-teaming-mobility',
    title: 'ESXi vSwitch Teaming (LACP Active vs MAC-Pinning), vMotion Mobility & Discovery Dependencies',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Select and validate the optimal ESXi uplink teaming policy (LACP Active + IP Hash vs MAC-Pinning + Originating Virtual Port / LBT) across EuroForge vPC leaves Node 111/112, ensuring zero-loss vMotion mobility and reliable LLDP/CDP discovery.',
    tags: ['ESXi Teaming', 'LACP', 'MAC-Pinning', 'vMotion', 'LLDP', 'IPG-VPC-ESX-LACP'],
    overview: 'Even a healthy ACI leaf-spine fabric drops or flaps VM packets if the **ACI Interface Policy Group (`IPG-VPC-ESX-LACP`)** disagrees with the **VMware DVS teaming mode**. On `ALPHA-LEAF-101/102` (`Node 111/112`, `Eth1/20-21`), two production-proven designs exist: **(1) `LACP Active` vPC** paired with VMware DVS **Enhanced/Basic LACP (`Route Based on IP Hash`)**, or **(2) `ACI MAC-Pinning` (`pcMode: mac-pin`)** paired with VMware **Route Based on Originating Virtual Port** or **Route Based on Physical NIC Load (LBT)**. Mixing LACP on the leaf with non-LACP teaming on ESXi—or misconfiguring `Notify Switches` and `LLDP`—breaks vMotion and causes split-brain MAC flapping.',
    keyConcepts: [
      { term: 'LACP Active (`IPG-VPC-ESX-LACP`) + DVS IP Hash', detail: 'Requires VMware **Enterprise Plus** DVS (`LACP` LAG). Both `Node 111` and `Node 112` bundle `Eth1/20` and `Eth1/21` into a vPC (`Po20`) and expect LACP PDUs (`Active`) from ESXi `vmnic0`/`vmnic1`. Benefits: true per-flow ECMP load balancing for single-VM multi-stream traffic and proactive link-bundle health negotiation. Caveat: ESXi PXE/kickstart installations or hosts booting before DVS LACP initializes require `LACP Suspend Individual = disabled` (or fallback/independent VLAN) so the host can boot.' },
      { term: 'ACI `MAC-Pinning` (`mac-pin`) + Originating Port / Physical NIC Load', detail: 'In `mac-pin` mode, the ACI vPC leaf treats each ESXi uplink as an independent physical port (no LACP/EtherChannel negotiation) while keeping identical VLAN/EPG policy across the pair. ESXi uses `Route Based on Originating Virtual Port` or `Route Based on Physical NIC Load (LBT)`—pinning each VM vNIC MAC cleanly to one `vmnic` at a time. Benefits: zero LACP PXE boot issues, zero hash-mismatch blackholes, and automatic LBT rebalancing above 75% uplink utilization.' },
      { term: 'vMotion Mobility, `Notify Switches` & Endpoint Plane Convergence', detail: 'When a VM vMotions from an ESXi host on `Node 111/112` to `Node 113/114`, ESXi DVS **MUST** have `Notify Switches = Yes` so the target host emits an immediate **RARP / GARP** frame. The new leaf (`Node 113`) learns the VM MAC/IP in `epm`, updates the spine **COOP** database, and sends a bounce/update so remote leaves stop encapsulating to `Node 111/112`—preventing multi-second traffic loss until ARP ages out.' },
      { term: 'CDP vs LLDP Discovery Dependencies on VMware vSwitches', detail: 'VMware Standard vSwitches (VSS) support **CDP only** (no LLDP), whereas VMware **DVS** supports both **CDP and LLDP** (default DVS LLDP mode is `Listen`; APIC `vSwitchPolCont` should explicitly set `LLDP = Both` or `CDP = Both` matching `IPG-VPC-ESX-LACP`). **Platform Caveat**: Never enable both CDP and LLDP simultaneously on the same port if legacy documentation warns of duplicate `compHv` adjacency race conditions—standardize on **LLDP** across DVS and Nexus 9000 ACI leaves unless Cisco UCS/legacy gear dictates CDP.' }
    ],
    architectureDetails: [
      {
        term: 'LACP Active vPC vs MAC-Pinning Packet Placement on Node 111/112',
        title: 'LACP Active vPC vs MAC-Pinning Packet Placement on Node 111/112',
        detail: 'ESXi Uplink Architecture in EuroForge `DC-ALPHA`:\n```\nOPTION A: LACP Active + DVS LACP LAG        OPTION B: ACI MAC-Pinning + LBT / Orig Port\n[ESXi Host] (vmnic0 + vmnic1 in LAG)        [ESXi Host] (VM-A -> vmnic0, VM-B -> vmnic1)\n   |  LACP PDUs  |  LACP PDUs                  |  No LACP   |  No LACP\n[Node 111]====vPC====[Node 112]             [Node 111]---(mac-pin)---[Node 112]\n* Hash determines link per flow             * Each VM MAC pinned to 1 vmnic; Notify Switches=Yes\n* Caution: PXE boot needs fallback!         * Zero PXE trap; simplest ESXi maintenance\n```'
      },
      {
        term: 'Critical Anti-Patterns That Cause Silent Drops',
        title: 'Critical Anti-Patterns That Cause Silent Drops',
        detail: 'Three lethal mismatches occur frequently in field deployments: (1) Enabling `LACP Active` on ACI without LACP on ESXi (ACI suspends individual ports if `suspend-individual` is on, or drops return traffic); (2) Using ESXi `Route Based on IP Hash` against independent `mac-pin` ports (causes constant MAC flapping between `Node 111` and `Node 112` and triggers ACI **Rogue Endpoint** quarantine); (3) Leaving `Failback = Yes` with flapping physical optics or `Notify Switches = No` during vMotion.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm `vSwitchPolCont` (`VMM-DOM-VMWARE`) port-channel policy (`lacp-active` vs `mac-pin`) matches `IPG-VPC-ESX-LACP` (`infraAccBndlGrp`) **before** attaching ESXi hosts, and verify `Notify Switches = Yes` on every portgroup. Operational Risk: Changing an active `infraAccBndlGrp` from `mac-pin` to `lacp-active` on live ESXi hosts drops **all** VMkernel (`vMotion`, `vSAN`, `NFS`) and VM traffic simultaneously until vCenter DVS LAG migration finishes.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Never flip `pcMode` on a shared `IPG-VPC-ESX-LACP` serving an active cluster in-place. Use a **Clone-and-Migrate** workflow: keep `IPG-VPC-ESX-LACP` untouched, build a canary vPC IPG (`IPG-VPC-ESX-MACPIN-V2`) for one evacuated ESXi host (`Maintenance Mode`), test vMotion + failover, and only repoint remaining hosts after validation. If the canary fails, put the host back in Maintenance Mode and repoint its `IFS` back to `IPG-VPC-ESX-LACP`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify LACP/MAC-Pinning Policy, LLDP Adjacency & Discovered ESXi NICs on APIC (Simulated evidence)',
        label: 'Verify LACP/MAC-Pinning Policy, LLDP Adjacency & Discovered ESXi NICs on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Inspect LACP policy, VMM vSwitch policy, and ESXi LLDP/pNIC inventory on APIC-ALPHA-01
moquery -c lacpLagPol -f 'lacp.LagPol.dn*"infra"'
moquery -c vmmVSwitchPolCont -f 'vmm.VSwitchPolCont.dn*"VMM-DOM-VMWARE"'
moquery -c compHpNic -f 'comp.HpNic.dn*"VMM-DOM-VMWARE"'
moquery -c lldpAdjEp -f 'lldp.AdjEp.sysDesc*"VMware"'`
      },
      {
        title: 'Verify vPC Bundle, LACP Neighbor & VM Endpoint Mobility on ALPHA-LEAF-101/102 (Simulated evidence)',
        label: 'Verify vPC Bundle, LACP Neighbor & VM Endpoint Mobility on ALPHA-LEAF-101/102 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Run on Node 111 / Node 112 to verify vPC bundle state, LACP PDUs, and VM RARP learning
show port-channel summary
show lacp neighbor interface port-channel 20
show lldp neighbors interface ethernet 1/20-21
show endpoint mac 0050.568a.1102`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show port-channel summary` on `Node 111` confirms `Po20` in state `(P)` (`Eth1/20(P)`), `show lacp neighbor` shows active partner PDUs from ESXi `vmnic0`, `show lldp neighbors` resolves the ESXi host FQDN, and `show endpoint mac 0050.568a.1102` immediately reflects the new leaf tunnel after vMotion.',
    comparisonTable: {
      title: 'ESXi Teaming Policies vs ACI vPC Interface Policy Group Modes',
      headers: ['ESXi DVS Teaming Mode', 'Required ACI IPG Mode', 'LACP / PXE Boot Behavior', 'MAC Flap / Rogue EP Risk', 'Operational Complexity'],
      rows: [
        ['DVS LACP LAG + IP Hash', 'vPC LACP Active', 'Requires disable-suspend-individual for PXE', 'Low (if LAG configured on all uplinks)', 'Higher (DVS LAG migration carefully staged)'],
        ['Originating Virtual Port ID', 'vPC MAC-Pinning (mac-pin)', 'No LACP; native PXE & ESXi boot ready', 'None (each VM pinned to single vmnic)', 'Lowest (recommended simple baseline)'],
        ['Physical NIC Load (LBT)', 'vPC MAC-Pinning (mac-pin)', 'No LACP; rebalances at >75% TX/RX load', 'None (RARP updates leaf on rebalance)', 'Low (best balance of simplicity + load)'],
        ['IP Hash (Static EtherChannel)', 'vPC Static Mode On (not recommended)', 'Brittle; no LACP PDU liveness verification', 'High if 1 uplink miswired or mismatched', 'Avoid in new ACI builds']
      ]
    },
    troubleshooting: [
      {
        symptom: 'After migrating an ESXi host to IPG-VPC-ESX-LACP, ACI triggers Rogue Endpoint Control faults and VMs intermittently drop packets every few seconds',
        causes: [
          'The ESXi host DVS portgroup is still using `Route Based on IP Hash` against a `mac-pin` ACI IPG (or vice versa), causing the VM MAC to bounce rapidly between `Node 111` and `Node 112`.',
          'A single ESXi host has one `vmnic` in a LACP LAG and another `vmnic` standalone.'
        ],
        resolution: [
          'Verify `show port-channel summary` and `show endpoint mac <vm-mac> history` on `Node 111/112` to confirm rapid interface oscillation.',
          'Align the DVS teaming policy (`LACP` for `lacp-active`, or `Originating Virtual Port` / `LBT` for `mac-pin`) and clear rogue endpoint quarantine if triggered.'
        ]
      },
      {
        symptom: 'VM traffic drops for 60-300 seconds immediately after vMotion from Node 111 to Node 113 until a ping is initiated from the VM',
        causes: [
          'DVS portgroup `Notify Switches` is set to `No`, so ESXi never sent RARP/GARP upon vMotion completion.',
          '`EPG-APP` on `Node 113` used `On-Demand` resolution immediacy and waited for vCenter event + OpFlex download.'
        ],
        resolution: [
          'Verify `Notify Switches = Yes` inside `vSwitchPolCont` (`VMM-DOM-VMWARE`) and confirm `compEpPD` pushes `Notify Switches` to vCenter.',
          'Set `Resolution Immediacy = Immediate` (or `Pre-Provision`) and `Deployment Immediacy = Immediate` on `EPG-APP` `fvRsDomAtt`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Validating ESXi LACP vs MAC-Pinning Teaming and vMotion RARP Convergence',
      objectives: [
        'Verify end-to-end alignment between `IPG-VPC-ESX-LACP`, `VMM-DOM-VMWARE` `vSwitchPolCont`, and `Node 111/112` `Po20`.',
        'Trace endpoint mobility across `Node 111` -> `Node 113` during simulated vMotion.'
      ],
      steps: [
        'Inspect `vmmVSwitchPolCont` and `lacpLagPol` on `APIC-ALPHA-01` to confirm `lacp-active` (or `mac-pin`) consistency.',
        'Check `show lacp neighbor` and `show lldp neighbors` on `Node 111` and `Node 112` for `Eth1/20-21`.',
        'Query `show endpoint mac 0050.568a.1102` before and after simulated vMotion to verify instant COOP/leaf endpoint update.'
      ]
    },
    interviewQA: [
      {
        q: 'Why do many senior ACI architects prefer ACI `MAC-Pinning` with VMware `Load-Based Teaming (LBT)` over `LACP Active` for ESXi hosts?',
        a: 'B1-B2: `MAC-Pinning` paired with VMware `LBT` (`Route Based on Physical NIC Load`) gives dynamic uplink utilization balancing without LACP negotiation complexity or PXE boot traps. Senior Detail: With `LACP Active` (`IPG-VPC-ESX-LACP`), an unconfigured ESXi host booting via PXE cannot form a LACP LAG unless `Suspend Individual` is disabled on ACI, and migrating existing ESXi hosts onto a DVS LACP LAG requires careful host-by-host staging. `mac-pin` treats `Eth1/20` on `Node 111` and `Eth1/21` on `Node 112` as independent links while VMware LBT automatically moves VM MACs (with `Notify Switches` RARP) if any `vmnic` exceeds 75% load. Follow-up: When IS `LACP Active` strictly better? When a single VM flow or storage/vMotion VMkernel stream needs multi-link ECMP hashing beyond one physical NIC’s bandwidth.',
        difficulty: 'Foundation'
      },
      {
        q: 'What happens in ACI if `Notify Switches` is disabled on the VMware DVS during vMotion, and how does `epm` eventually recover?',
        a: 'B1-B2: Without `Notify Switches = Yes`, the destination leaf does not receive a RARP frame after vMotion, so the fabric keeps forwarding traffic to the old leaf until the VM transmits a packet or the endpoint ages out. Senior Detail: When VM-A moves from `Node 111` to `Node 113`, `Node 111` still holds VM-A’s MAC/IP in its local `epm` table and spines (`COOP`) still point to `Node 111`’s TEP. Inbound traffic arriving at `Node 111` gets dropped or misdelivered until VM-A sends outbound traffic (triggering data-plane learning on `Node 113` -> `COOP` update -> `Bounce` entry). Enabling `Notify Switches = Yes` forces ESXi to send an immediate RARP frame on vMotion cutover, collapsing convergence to sub-second. Follow-up: Which ACI feature can also probe silent endpoints? `Endpoint Retention` / `GARP-based EP Move Detection` / BD `ARP flooding` + `Unicast Routing` probes.',
        difficulty: 'Intermediate'
      },
      {
        q: 'A VMware admin enables `Route Based on IP Hash` on a DVS portgroup while the ACI leaf IPG is configured as `mac-pin`. Explain the exact hardware failure mechanism.',
        a: 'B1-B2: The ESXi host sprays outbound packets for the same VM MAC across both `vmnic0` (`Node 111`) and `vmnic1` (`Node 112`), causing ACI to see the same MAC/IP rapidly flapping between two non-bundled leaves and triggering Rogue Endpoint quarantine. Senior Detail: Under `mac-pin`, `Node 111` and `Node 112` do NOT share a vPC port-channel interface ID for that host—each port is a standalone local interface (`Eth1/20` vs `Eth1/21`). When ESXi hashes flow-1 out `vmnic0` and flow-2 out `vmnic1`, `Node 111` and `Node 112` fight over ownership of the VM MAC in COOP every millisecond. Within seconds, APIC’s **Rogue Endpoint Control** (`epControlP`) detects excessive `epMove` frequency and blackholes/quarantines the MAC (`F2761`/`F2762`). Follow-up: How do you fix it? Either switch ESXi back to `Originating Virtual Port` / `LBT`, or migrate both ACI and ESXi cleanly to `LACP Active` vPC.',
        difficulty: 'Senior'
      },
      {
        q: 'When designing EuroForge DC-ALPHA ESXi racks with LACP Active (`IPG-VPC-ESX-LACP`), how do you guarantee bare-metal ESXi Auto Deploy / PXE boot works reliably?',
        a: 'B1-B2: Disable `Suspend Individual Port` (`suspend-individual`) in the ACI LACP policy (`lacpLagPol`) so a booting host that cannot yet speak LACP still receives its PXE/VLAN traffic over an individual link until the ESXi kernel/DVS loads LACP. Senior Detail: By default, ACI LACP policies have `Suspend Individual` enabled (`ctrl: susp-ind`), meaning `Node 111` places `Eth1/20` into `suspended` `(s)` state whenever no LACP PDUs arrive—blocking BIOS PXE boot and ESXi installer DHCP! By creating a dedicated `POL-LACP-ACTIVE-NOSUSPEND` (`susp-ind` unchecked, `graceful-conv` configured as needed) for `IPG-VPC-ESX-LACP`, `Eth1/20` operates in standalone individual mode during BIOS boot and seamlessly aggregates into `Po20` once vSphere DVS LACP initializes. Follow-up: What security risk exists if `susp-ind` is disabled? Only one link forwards until LACP comes up; ensure STP BPDU Guard / MCP remains enabled.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC and VMware vCenter Integration Guide, Release 6.0(x)', url: REFS.aciVmm60 },
      { label: 'Cisco ACI Access Policies Overview', url: REFS.aciAccessOverview }
    ]
  });

  // =========================================================================
  // 4. aci5d3-svc-phys-vs-vmm-domain-tradeoffs
  // =========================================================================
  addTopic(cisco, CAT, SUB_SVC, {
    id: 'aci5d3-svc-phys-vs-vmm-domain-tradeoffs',
    title: 'Physical Domain (Static Paths) vs VMM Domain Coexistence, Hybrid Migration & Failure Domains',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Compare Physical Domain static path binding against VMM Domain dynamic orchestration for virtualization clusters in EuroForge DC-ALPHA, design safe dual-domain coexistence on the same EPG, and establish a non-disruptive hybrid migration playbook.',
    tags: ['Physical Domain', 'VMM Domain', 'Coexistence', 'Migration', 'VP-PHYS-STATIC', 'Failure Domain'],
    overview: 'Not every VMware cluster in an enterprise runs under an ACI VMM Domain. Many senior architects intentionally attach ESXi hosts via a **Physical Domain (`PHYS-DOM-PROD` + `VP-PHYS-STATIC`)** using static path bindings (`fvRsPathAtt`), valuing predictable VLAN IDs and zero vCenter API coupling over DVS portgroup automation. Even better, ACI natively supports **coexistence**: `EPG-APP` can simultaneously bind to `PHYS-DOM-PROD` (bare-metal or static ESXi on `vlan-102`) and `VMM-DOM-VMWARE` (dynamic VMM ESXi on `vlan-1102`)—provided strict VLAN pool separation is maintained.',
    keyConcepts: [
      { term: 'Physical Domain for ESXi: Predictability & Zero API Coupling', detail: 'Connecting ESXi hosts via `PHYS-DOM-PROD` means APIC never touches vCenter. Network engineers explicitly declare static trunk VLANs (`vlan-102`) on `IFS-ESX-VPC` (`fvRsPathAtt`), and vSphere admins create matching static DVS portgroups. Benefits: zero vCenter credential/TLS lifecycle risk, no DVS version matrix lock, and identical operational workflow for VMware, Proxmox/KVM, Hyper-V, and bare-metal servers.' },
      { term: 'Dual-Domain EPG Coexistence Rules (Non-Overlapping VLAN Pools)', detail: 'A single EPG (`EPG-APP`) and Bridge Domain (`BD-APP-102`) can bind both `PHYS-DOM-PROD` (`vlan-102`) and `VMM-DOM-VMWARE` (`vlan-1102`). Both encapsulations map to the exact same `BD-APP-102` VNID and `EPG-APP` `sclass`/`pcTag`, so bare-metal hosts on `vlan-102` and VMs on `vlan-1102` communicate at L2 with zero contract friction. **Mandatory Rule**: `VP-PHYS-STATIC` (`101-120`) and `VP-VMM-DYN` (`1100-1199`) must NEVER overlap on the same leaf or AEP.' },
      { term: 'Hybrid Migration Pattern (Physical Static <-> VMM Dynamic)', detail: 'Migrating an ESXi cluster from Physical Static (`vlan-102`) to VMM Dynamic (`vlan-1102`) without downtime uses dual-domain EPG coexistence: (1) attach `VMM-DOM-VMWARE` (`VP-VMM-DYN`) alongside `PHYS-DOM-PROD` on `EPG-APP`, (2) add a temporary/migrated ESXi host or dual uplinks, (3) vMotion or swing VM vNICs from static portgroup (`PG-APP-102`) to VMM portgroup (`TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP` `vlan-1102`), and (4) decommission static bindings only after zero endpoints remain on `vlan-102`.' },
      { term: 'Operational Failure Domains & Organizational Boundaries', detail: 'In `VMM-DOM-VMWARE`, an accidental APIC `fvRsDomAtt` removal or corrupted vCenter DVS sync can delete portgroups and impact live VMs; in `PHYS-DOM-PROD`, vCenter outages cannot affect fabric VLANs, **but** manual human drift (vSphere admin creates `VLAN 102` portgroup while ACI engineer forgets `fvRsPathAtt` on a new rack) causes blackholes when VMs vMotion to the un-trunked rack.' }
    ],
    architectureDetails: [
      {
        term: 'Dual-Domain Coexistence on EPG-APP & BD-APP-102',
        title: 'Dual-Domain Coexistence on EPG-APP & BD-APP-102',
        detail: 'Single EPG Serving Bare-Metal Static + VMM Dynamic Simultaneously:\n```\n                     [BD-APP-102 (10.102.1.1/24)] <-> [EPG-APP (pcTag 10939)]\n                                    /                         \\\n         (Static Binding: fvRsPathAtt)                       (Dynamic Binding: fvRsDomAtt)\n                  /                                                       \\\n   [PHYS-DOM-PROD / VP-PHYS-STATIC]                         [VMM-DOM-VMWARE / VP-VMM-DYN]\n   vlan-102 (Node 111 Eth1/10 Bare-Metal)                   vlan-1102 (Node 111/112 Eth1/20 ESXi)\n   * Same BD VNID & same EPG pcTag -> wire-speed L2 + identical CON-WEB-TO-APP / CON-APP-TO-DB!\n```'
      },
      {
        term: 'Why Overlapping VLAN Pools Break Dual-Domain Leaves',
        title: 'Why Overlapping VLAN Pools Break Dual-Domain Leaves',
        detail: 'If `VP-PHYS-STATIC` and `VP-VMM-DYN` both contain `vlan-105` and attach to `Node 111` (either via a shared AEP or two AEPs on the same leaf when Per-Port VLAN is off), the leaf ASIC cannot map `vlan-105` simultaneously to `BD-A` and `BD-B`—raising `F0467` / `vlan-comp-err` or silently dropping dynamic allocations.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Audit `moquery -c fvnsEncapBlk` across **all** VLAN pools (`VP-PHYS-STATIC`, `VP-VMM-DYN`, `VP-L3OUT-STATIC`) before binding dual domains to `EPG-APP`; verify `show endpoint vlan 102` counts zero VMM-migrated VMs before deleting static `fvRsPathAtt`. Operational Risk: Binding both `PHYS-DOM-PROD` and `VMM-DOM-VMWARE` to the **same** physical `IPG` via one AEP without disjoint VLAN pools triggers leaf `vlanCktEp` collisions, and removing `fvRsDomAtt` prematurely drops VMs still on the VMM portgroup.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Keep the legacy domain (`PHYS-DOM-PROD` `vlan-102` portgroup and `fvRsPathAtt`) intact throughout the migration window. If a VM loses connectivity on the new VMM portgroup (`vlan-1102`), swing the VM vNIC back to the static portgroup (`PG-APP-102`) in vCenter within 5 seconds—no APIC policy rebuild required.'
      }
    ],
    cliConfigs: [
      {
        title: 'Audit Dual-Domain EPG Attachments and Verify Non-Overlapping VLAN Pools on APIC (Simulated evidence)',
        label: 'Audit Dual-Domain EPG Attachments and Verify Non-Overlapping VLAN Pools on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify EPG-APP domain attachments (PHYS + VMM), static paths, and VLAN pool boundaries
moquery -c fvRsDomAtt -f 'fv.RsDomAtt.dn*"epg-EPG-APP"'
moquery -c fvRsPathAtt -f 'fv.RsPathAtt.dn*"epg-EPG-APP"'
moquery -c fvnsEncapBlk -f 'fvns.EncapBlk.dn*"VP-PHYS-STATIC"'
moquery -c fvnsEncapBlk -f 'fvns.EncapBlk.dn*"VP-VMM-DYN"'`
      },
      {
        title: 'Verify Dual Encapsulation (vlan-102 Static + vlan-1102 Dynamic) on ALPHA-LEAF-101 (Simulated evidence)',
        label: 'Verify Dual Encapsulation (vlan-102 Static + vlan-1102 Dynamic) on ALPHA-LEAF-101 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Confirm Node 111 maps both vlan-102 and vlan-1102 into BD-APP-102 and EPG-APP
show vlan extended | grep -E "102|1102|EPG-APP"
show endpoint vlan 102
show endpoint vlan 1102
show system internal epm endpoint all | grep -E "vlan 102|vlan 1102"`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` confirms `EPG-APP` binds both `PHYS-DOM-PROD` (`vlan-102` static) and `VMM-DOM-VMWARE` (`vlan-1102` dynamic) with zero overlap between `101-120` and `1100-1199`; on `Node 111`, both VLANs resolve to the identical `BD-APP-102` VNID and `EPG-APP` `pcTag`.',
    comparisonTable: {
      title: 'Physical Domain (Static) vs VMM Domain (Dynamic) vs Dual-Domain Hybrid',
      headers: ['Decision Factor', 'Physical Domain Only (Static)', 'VMM Domain Only (Dynamic)', 'Dual-Domain Coexistence (Hybrid)'],
      rows: [
        ['vCenter API Dependency', 'Zero (survives vCenter rebuilds)', 'Required for PG creation & VM visibility', 'Scoped to VMM cluster; static path independent'],
        ['New EPG Rollout Speed', 'Requires APIC static path + vCenter PG creation', 'Single APIC fvRsDomAtt creates PG automatically', 'Supports staged per-cluster rollout'],
        ['New Rack / ESXi Scale Error Risk', 'High if engineer misses static path on 1 rack', 'Low (APIC pushes VLAN via LLDP/AEP)', 'Low on VMM racks; static racks stay explicit'],
        ['Multi-Hypervisor Support (KVM/Proxmox)', 'Universal standard IEEE 802.1Q trunking', 'VMware vCenter / SCVMM / OpenShift specific', 'Clean bridge across VMware + Bare-Metal/KVM'],
        ['VLAN Pool Hygiene Requirement', 'Static pool (VP-PHYS-STATIC)', 'Dynamic pool (VP-VMM-DYN)', 'Strictly disjoint static & dynamic VLAN ranges']
      ]
    },
    troubleshooting: [
      {
        symptom: 'VMware VMs on vlan-1102 cannot communicate with bare-metal app nodes on vlan-102 inside EPG-APP despite sharing BD-APP-102',
        causes: [
          '`Intra-EPG Isolation` is enabled on `EPG-APP`, blocking L2 communication between members of the same EPG (including across static and VMM encapsulations).',
          'Static `vlan-102` was inadvertently bound to a different EPG or `BD-APP-102` has `ARP Flooding` disabled with `Limit IP Learning to Subnet` dropping secondary IPs.'
        ],
        resolution: [
          'Inspect `fvAEPg` `pcEnfPref` (`enforced` vs `unenforced`) via `moquery` to verify Intra-EPG Isolation state.',
          'Run `show vlan extended` on `Node 111` to verify `vlan-102` and `vlan-1102` map to the identical `BD-APP-102` VNID and `EPG-APP` `pcTag`.'
        ]
      },
      {
        symptom: 'Attaching VMM-DOM-VMWARE to EPG-APP raises fault F0467 (encap-already-in-use) on Node 111',
        causes: [
          '`VP-VMM-DYN` overlaps with `VP-PHYS-STATIC` (or `VP-L3OUT-STATIC`) on `Node 111` where `Per-Port VLAN` (`scope: port-local`) is not enabled.',
          'An old static path on `Node 111` still uses the same VLAN ID that APIC dynamically picked from `VP-VMM-DYN`.'
        ],
        resolution: [
          'Compare all `fvnsEncapBlk` ranges across pools linked to `Node 111` and remove overlapping blocks.',
          'Purge stale `fvRsPathAtt` static bindings or adjust `VP-VMM-DYN` range to a strictly disjoint block (`1100-1199`).'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Dual-Domain Coexistence and Staged Physical-to-VMM Migration for EPG-APP',
      objectives: [
        'Attach both `PHYS-DOM-PROD` and `VMM-DOM-VMWARE` safely to `EPG-APP` without VLAN pool collisions.',
        'Verify wire-speed L2 communication between a bare-metal endpoint (`vlan-102`) and a VMM VM (`vlan-1102`).'
      ],
      steps: [
        'Audit `VP-PHYS-STATIC` (`101-120`) and `VP-VMM-DYN` (`1100-1199`) via `moquery -c fvnsEncapBlk` to confirm zero overlap.',
        'Bind `VMM-DOM-VMWARE` (`fvRsDomAtt`) to `EPG-APP` while retaining static `fvRsPathAtt` (`vlan-102`) on `Node 111/Eth1/10`.',
        'Verify `show vlan extended` and `show endpoint` on `Node 111` confirm both `vlan-102` and `vlan-1102` belong to `BD-APP-102` and `EPG-APP`.'
      ]
    },
    interviewQA: [
      {
        q: 'Why do many large enterprises choose Physical Domains with static bindings for ESXi hosts instead of VMware VMM Domains?',
        a: 'B1-B2: Physical Domains eliminate operational coupling between APIC and vCenter, keep VLAN IDs deterministic across teams, and avoid DVS compatibility matrix constraints. Senior Detail: In environments where separate network and virtualization teams maintain strict change boundaries, `PHYS-DOM-PROD` ensures a vCenter upgrade, TLS cert expiry, or accidental APIC domain change cannot delete live DVS portgroups. Additionally, `VP-PHYS-STATIC` works uniformly across VMware, Proxmox/KVM, Nutanix AHV, and bare-metal servers—trading away only VMM dynamic portgroup automation and VM-attribute uSeg EPGs. Follow-up: What is the main operational risk of Physical Domains for ESXi? Human mismatch—forgetting to add `fvRsPathAtt` on a newly deployed rack before vMotion places a VM there.',
        difficulty: 'Foundation'
      },
      {
        q: 'Can one EPG simultaneously use a Physical Domain static VLAN and a VMM Domain dynamic VLAN, and how does ACI forward traffic between them?',
        a: 'B1-B2: Yes—an EPG can bind both `PHYS-DOM-PROD` and `VMM-DOM-VMWARE`, and endpoints on both VLANs communicate seamlessly because both encapsulations map to the same Bridge Domain VNID and EPG `pcTag`. Senior Detail: On `Node 111`, `vlan-102` (bare-metal `Eth1/10`) and `vlan-1102` (ESXi `Eth1/20`) are merely local ingress port/encap classifiers; once inside the leaf ASIC, packets carry the exact same `BD-APP-102` VNID and `EPG-APP` `sclass`. No contract is needed between them unless `Intra-EPG Isolation` is enabled. Follow-up: What is the one non-negotiable rule for dual-domain coexistence? `VP-PHYS-STATIC` and `VP-VMM-DYN` must have strictly non-overlapping VLAN ranges.',
        difficulty: 'Intermediate'
      },
      {
        q: 'How would you migrate a live 20-host ESXi cluster in EuroForge DC-ALPHA from Physical Domain (`vlan-102`) to VMM Domain (`VMM-DOM-VMWARE`) with zero application downtime?',
        a: 'B1-B2: Use dual-domain coexistence on the EPGs alongside staged host evacuation so static and VMM portgroups operate concurrently during cutover. Senior Detail: First, ensure `VP-VMM-DYN` (`1100-1199`) is completely disjoint from `VP-PHYS-STATIC` (`101-120`), attach `VMM-DOM-VMWARE` to `EPG-APP` (`vlan-1102`), and provision the VMM DVS on a separate `AEP-VMWARE-ESX` / canary ESXi hosts (or secondary uplinks if sharing hosts). Place one ESXi host in Maintenance Mode, move its uplinks to `VMM-DOM-VMWARE`, validate `Immediate` LLDP/VLAN push on `Node 111/112`, then vMotion VMs onto the VMM host while swinging their vNICs from `PG-APP-102` to `TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP`. Only remove `fvRsPathAtt` (`vlan-102`) after `show endpoint vlan 102` drops to zero. Follow-up: Why not flip the existing `AEP` and `IPG` in place? Doing so breaks every ESXi host on that `IFS` simultaneously.',
        difficulty: 'Senior'
      },
      {
        q: 'Compare the failure domain of an accidental APIC deletion in VMM-DOM-VMWARE versus PHYS-DOM-PROD.',
        a: 'B1-B2: Removing `VMM-DOM-VMWARE` (`fvRsDomAtt`) instructs vCenter to delete the DVS portgroup across every ESXi host at once, whereas a static `fvRsPathAtt` error typically affects only one bound leaf port or vPC. Senior Detail: Because `fvRsDomAtt` is a single relationship object representing the entire vCenter DVS portgroup, deleting it (or pushing an empty REST overwrite on `fvAEPg`) triggers an immediate `DestroyNetwork` / portgroup tear-down across all ESXi hosts in `DC-ALPHA`—even if `APIC` policies were otherwise healthy. Conversely, `PHYS-DOM-PROD` requires individual `fvRsPathAtt` entries per port/vPC (or AEP static bindings), isolating human mistakes unless someone edits the shared `AEP` or `VP-PHYS-STATIC` itself. Follow-up: How do you protect against both? Enforce APIC RBAC security domains, GitOps/Terraform state plans, and pre-change `configExportP` snapshots.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC and VMware vCenter Integration Guide, Release 6.0(x)', url: REFS.aciVmm60 },
      { label: 'Cisco ACI Access Policies Overview', url: REFS.aciAccessOverview }
    ]
  });

  // =========================================================================
  // 5. aci5d3-svc-firewall-routed-vs-service-graph
  // =========================================================================
  addTopic(cisco, CAT, SUB_SVC, {
    id: 'aci5d3-svc-firewall-routed-vs-service-graph',
    title: 'Conventional Routed Firewall Insertion (Two-VRF L3Out) vs Managed/Unmanaged ACI Service Graphs',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Evaluate Two-VRF routed firewall insertion (L3Out sandwich) versus Managed and Unmanaged ACI Service Graph PBR architectures for EuroForge FW-ALPHA-HA, weighing routing simplicity against single-VRF selective redirection.',
    tags: ['Firewall Insertion', 'Two-VRF', 'L3Out', 'Service Graph', 'Unmanaged PBR', 'FW-ALPHA-HA'],
    overview: 'Inserting a stateful Next-Generation Firewall (`FW-ALPHA-HA`) into Cisco ACI presents a foundational architectural fork: **(1) Conventional Routed Insertion (Two-VRF Sandwich)** using standard `L3Out` peering (`BGP`/`OSPF`/Static) with zero Service Graph objects, **(2) Managed Service Graph** (APIC pushes firewall config via vendor Device Package), or **(3) Unmanaged Service Graph with Policy-Based Redirect (PBR)**. In modern production ACI (`APIC 5.2(x)/6.0(x)`), **Managed Device Packages** are largely avoided due to version lock and organizational friction, leaving engineers to choose deliberately between **Two-VRF Routed L3Out** and **Unmanaged PBR Service Graph**.',
    keyConcepts: [
      { term: 'Conventional Routed Firewall (Two-VRF `L3Out` Sandwich)', detail: 'Places untrusted zones (`L3OUT-WAN-BGP` / DMZ) in `VRF-OUTSIDE` and internal tiers (`EPG-WEB`, `EPG-APP`) in `VRF-PROD`. `FW-ALPHA-HA` bridges the two VRFs via dedicated `L3Out` transit interfaces (`L3OUT-FW-OUT` and `L3OUT-FW-IN`) or static/BGP peering. Routing tables alone dictate traffic paths—zero PBR TCAM complexity—but inspecting **east-west** flows inside `VRF-PROD` (`EPG-WEB` -> `EPG-APP`) would force splitting every inspected tier into separate VRFs.' },
      { term: 'Managed Service Graph (APIC Device Package Model)', detail: 'Uses a vendor-supplied ZIP **Device Package** uploaded to APIC so `vnsGraphInst` pushes VLANs, subinterfaces, VIPs, and even firewall security rules onto the firewall. **Real-world caveat**: Rigid APIC-to-Device-Package version coupling blocks routine NGFW/APIC upgrades, and security teams strongly reject APIC overwriting Panorama/FortiManager policies—making Managed Graphs rare in modern enterprise ACI.' },
      { term: 'Unmanaged Service Graph with PBR (`vnsAbsGraph` without Device Package)', detail: 'Clean separation of duties: **Security owns `FW-ALPHA-HA`** (interfaces, zones, App-ID/IPS rules); **Network owns APIC**, deploying an Unmanaged Service Graph + PBR (`vnsSvcRedirectPol`) inside a **single VRF (`VRF-PROD`)**. Only contracts explicitly bound to the Service Graph (`CON-WEB-TO-APP` or `CON-WAN-TO-WEB`) redirect packets to `FW-ALPHA-HA` (`10.10.250.10`), while uninspected flows (`EPG-APP` -> `EPG-DB`) route directly at leaf line rate.' },
      { term: 'Hardware, Release & Operational Trade-Offs', detail: 'Two-VRF `L3Out` works on **every** ACI leaf hardware generation and APIC release with standard BGP/BFD failover. Unmanaged PBR requires **EX/FX/FX2/FX3/GX CloudScale** leaves for full symmetric/resilient hashing and Multi-Pod local-pod PBR features (`APIC 4.2+/5.x/6.x`), consumes leaf `zoning-rule` TCAM and redirect tables, and demands strict IPSLA health tracking (`vnsRedirectHealthGroup`).' }
    ],
    architectureDetails: [
      {
        term: 'Two-VRF Routed Sandwich vs Single-VRF Unmanaged PBR Architecture',
        title: 'Two-VRF Routed Sandwich vs Single-VRF Unmanaged PBR Architecture',
        detail: 'Comparing Firewall Insertion Models in EuroForge `DC-ALPHA`:\n```\nMODEL A: TWO-VRF ROUTED L3OUT SANDWICH        MODEL B: SINGLE-VRF UNMANAGED PBR GRAPH\n[VRF-OUTSIDE (L3OUT-WAN-BGP)]                   [VRF-PROD (Single VRF)]\n       | (L3OUT-FW-OUT)                            |-- EPG-APP <-> EPG-DB (Direct Line-Rate)\n[FW-ALPHA-HA] (Routes & Inspects)                  |-- EPG-WEB <-> EPG-APP (Contract + PBR!)\n       | (L3OUT-FW-IN)                                     | redir MAC -> 00:50:56:fa:01:10\n[VRF-PROD (EPG-WEB/APP/DB)]                        [FW-ALPHA-HA (10.10.250.10) One-Arm/Two-Arm]\n* Standard BGP/OSPF; zero PBR TCAM              * Selective per-port/per-contract firewalling\n```'
      },
      {
        term: 'North-South vs East-West Decision Heuristic',
        title: 'North-South vs East-West Decision Heuristic',
        detail: 'For pure **North-South perimeter inspection** (`WAN-RTR-01/02` <-> `DC-ALPHA`), a **Two-VRF Routed `L3Out` Sandwich** is simpler, easier to troubleshoot (`show ip route`), and immune to PBR health-check subtleties. For selective **East-West micro-perimeter inspection** (`EPG-WEB` -> `EPG-APP` inside `VRF-PROD`, or DMZ intra-VRF tiers without splitting VRFs), **Unmanaged Service Graph PBR** is the clear architectural winner.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm leaf ASIC generation (`N9K-C93180YC-FX3` supports full PBR feature set), verify `FW-ALPHA-HA` NAT behavior (SNAT breaks un-NATted PBR return symmetry unless Two-Arm/routing accounts for it), and decide fail-closed vs bypass behavior before choosing PBR. Operational Risk: Deploying a Managed Device Package on production firewalls risks APIC pushing destructive interface/ACL overwrites during policy edits, while poorly scoped `vzAny` PBR can inadvertently hairpin backups (`EPG-DB` -> NFS) through `FW-ALPHA-HA` and saturate firewall throughput.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Under Unmanaged Service Graph PBR, detaching the Service Graph from the `vzBrCP` subject (`vzRsSubjGraphAtt`) immediately reverts the contract to a direct hardware `permit` `zoning-rule`—bypassing `FW-ALPHA-HA` cleanly within seconds during an incident (if security approval allows temporary bypass). Under Two-VRF `L3Out`, rollback relies on standard BGP/static route-map preference changes or redundant `FW-ALPHA-HA` HA failover.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect Unmanaged Service Graph Objects vs L3Out VRF Routing on APIC (Simulated evidence)',
        label: 'Inspect Unmanaged Service Graph Objects vs L3Out VRF Routing on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Compare L3Out external routing vs Unmanaged Service Graph MOs in TEN-PRODUCTION
moquery -c l3extOut -f 'l3ext.Out.dn*"TEN-PRODUCTION"'
moquery -c vnsAbsGraph -f 'vns.AbsGraph.dn*"TEN-PRODUCTION"'
moquery -c vnsLDevVip -f 'vns.LDevVip.dn*"TEN-PRODUCTION"'
moquery -c vzRsSubjGraphAtt -f 'vz.RsSubjGraphAtt.dn*"TEN-PRODUCTION"'`
      },
      {
        title: 'Verify Two-VRF Routing Table vs Single-VRF PBR Zoning-Rule on ALPHA-BL-105 (Simulated evidence)',
        label: 'Verify Two-VRF Routing Table vs Single-VRF PBR Zoning-Rule on ALPHA-BL-105 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Inspect VRF-PROD route table and PBR redir entries on Node 115
show ip route vrf TEN-PRODUCTION:VRF-PROD
show ip bgp vrf TEN-PRODUCTION:VRF-PROD summary
show service redir info
show zoning-rule scope 2818049 | grep -i redir`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `l3extOut` confirms `L3OUT-WAN-BGP` (`AS 65100 <-> 65500`), while `vnsAbsGraph` and `vnsLDevVip` display the Unmanaged Service Graph bound via `vzRsSubjGraphAtt`; on `Node 115`, `show service redir info` shows active redirect policy for `10.10.250.10` alongside `redir` rules in `show zoning-rule`.',
    comparisonTable: {
      title: 'Two-VRF Routed Firewall vs Managed Service Graph vs Unmanaged PBR Service Graph',
      headers: ['Dimension', 'Two-VRF Routed L3Out Sandwich', 'Managed Service Graph (Device Pkg)', 'Unmanaged Service Graph + PBR'],
      rows: [
        ['Firewall Policy Ownership', '100% Security Team (Panorama/FortiMgr)', 'Shared/APIC pushes L2-L7 config', '100% Security Team; APIC owns L2/L3 PBR only'],
        ['East-West Inspection Flexibility', 'Requires splitting VRFs per zone', 'Per-contract selective insertion', 'Per-contract / per-port selective in 1 VRF'],
        ['APIC / Firewall Version Lock', 'None (standard BGP/OSPF/Static)', 'Severe (Device Package matrix lock)', 'None (standard VLAN/MAC/IP interfaces)'],
        ['Hardware / TCAM Dependency', 'Zero PBR TCAM; standard RIB/FIB', 'Service Graph + PBR/L2 plumbing', 'Requires CloudScale PBR + IPSLA tracking'],
        ['Bypass / Rollback Speed', 'Route-map / BGP policy change', 'Complex graph detach + FW cleanup', 'Remove vzRsSubjGraphAtt -> direct leaf permit']
      ]
    },
    troubleshooting: [
      {
        symptom: 'In a Two-VRF routed firewall sandwich, traffic from L3OUT-WAN-BGP reaches EPG-WEB, but return traffic bypasses FW-ALPHA-HA or drops',
        causes: [
          'A leaked route or unintended `shared` subnet exists between `VRF-OUTSIDE` and `VRF-PROD`, letting ACI route directly without traversing `FW-ALPHA-HA`.',
          'BGP AS-Path or `L3OUT-FW-IN` route advertisement omits `BD-WEB-101` (`10.101.1.0/24` not marked `public` / `Advertised Externally`).'
        ],
        resolution: [
          'Inspect `show ip route vrf TEN-PRODUCTION:VRF-PROD` and `VRF-OUTSIDE` on `ALPHA-BL-105/106` to confirm zero unintended inter-VRF route leaks.',
          'Verify `BD-WEB-101` subnet scope (`public`) and confirm `L3OUT-FW-IN` associates with `BD-WEB-101` and exports `10.101.1.0/24` to `FW-ALPHA-HA`.'
        ]
      },
      {
        symptom: 'After binding an Unmanaged Service Graph to CON-WEB-TO-APP, traffic hits FW-ALPHA-HA only on TCP/8443 while ICMP/SSH bypasses or drops',
        causes: [
          'Only the `TCP/8443` subject (`vzSubj`) has `vzRsSubjGraphAtt` bound; other subjects under `CON-WEB-TO-APP` either allow direct leaf permit or are not listed in the contract.',
          '`FW-ALPHA-HA` policy permits `TCP/8443` but drops ICMP unless explicitly allowed in both ACI filter and NGFW policy.'
        ],
        resolution: [
          'Run `moquery -c vzSubj -f \'vz.Subj.dn*"CON-WEB-TO-APP"\'` and verify which subjects link to the Service Graph vs direct filters.',
          'Check `show zoning-rule` on `Node 111` to verify `redir` vs `permit` actions per filter ID (`fltId`), and inspect `FW-ALPHA-HA` traffic logs.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Comparing Two-VRF Routed Firewall vs Unmanaged Service Graph PBR in TEN-PRODUCTION',
      objectives: [
        'Trace how `L3OUT-WAN-BGP` routes north-south traffic vs how `vnsAbsGraph` + `vzRsSubjGraphAtt` selectively redirects `CON-WEB-TO-APP`.',
        'Verify clean separation of security policy on `FW-ALPHA-HA` from APIC PBR plumbing.'
      ],
      steps: [
        'Query `vnsAbsGraph`, `vnsLDevVip`, and `vzRsSubjGraphAtt` on `APIC-ALPHA-01` to inspect the unmanaged Service Graph template.',
        'Run `show ip route vrf TEN-PRODUCTION:VRF-PROD` on `Node 115` and compare against `show zoning-rule` `redir` entries.',
        'Verify that `CON-APP-TO-DB` (`TCP/5432`) remains a direct leaf `permit` rule without hitting `FW-ALPHA-HA`.'
      ]
    },
    interviewQA: [
      {
        q: 'Why have most enterprise ACI deployments abandoned Managed Service Graphs (Device Packages) in favor of Unmanaged Service Graphs with PBR?',
        a: 'B1-B2: Managed Device Packages create tight version lock between APIC and third-party firewalls and force network teams to push security configs through APIC rather than native tools like Panorama or FortiManager. Senior Detail: In real operations, a Managed Graph requires upgrading or validating a vendor ZIP package every time APIC (`6.0(x)`) or `PAN-OS`/`FortiOS` updates, and any out-of-band edit on the firewall causes state drift. An Unmanaged Service Graph cleanly decouples ownership: APIC automates the ACI Bridge Domains, VLANs, and PBR `zoning-rule` redirects (`vnsSvcRedirectPol`), while security engineers keep 100% native control of `FW-ALPHA-HA`. Follow-up: What is the one construct you lose with Unmanaged Graphs? Zero-touch APIC pushing of firewall interfaces/rules—which security teams rarely want anyway.',
        difficulty: 'Foundation'
      },
      {
        q: 'When would you recommend a conventional Two-VRF Routed Firewall (L3Out sandwich) over ACI Policy-Based Redirect (PBR)?',
        a: 'B1-B2: Choose a Two-VRF Routed Firewall when all traffic between two macro security zones (such as Internet/WAN and Production) must unconditionally traverse the firewall using standard routing without per-contract redirection rules. Senior Detail: For `L3OUT-WAN-BGP` perimeter isolation (`VRF-OUTSIDE` <-> `FW-ALPHA-HA` <-> `VRF-PROD`), a Two-VRF sandwich guarantees by routing topology that no packet can leak across VRFs even if a contract is misconfigured, avoids PBR TCAM/IPSLA complexity, and works identically across all leaf ASICs. Use Unmanaged PBR when you want *selective* east-west firewalling inside `VRF-PROD` (e.g., `EPG-WEB` -> `EPG-APP` inspected, `EPG-APP` -> `EPG-DB` direct) without proliferating VRFs. Follow-up: Can both models coexist in EuroForge `DC-ALPHA`? Yes—Two-VRF `L3Out` for North-South perimeter and Unmanaged PBR for targeted East-West micro-perimeters.',
        difficulty: 'Intermediate'
      },
      {
        q: 'How does an Unmanaged Service Graph allow selective port-level inspection inside VRF-PROD without forcing every EPG into a separate VRF?',
        a: 'B1-B2: Because the Service Graph attaches to individual Contract Subjects (`vzSubj`), APIC programs `redir` TCAM actions only for matching source/destination `pcTag` and L4 ports while keeping non-matching flows on direct leaf routing. Senior Detail: Under `VRF-PROD`, `EPG-WEB` (`10.101.1.0/24`) and `EPG-APP` (`10.102.1.0/24`) both use ACI Distributed Anycast Gateways. In `CON-WEB-TO-APP`, binding `vzRsSubjGraphAtt` to the `HTTPS-8443` subject programs a leaf `zoning-rule` with action `redir` to `10.10.250.10` (`00:50:56:fa:01:10`), whereas `CON-APP-TO-DB` (`TCP/5432`) has no Service Graph attached and remains a wire-speed `permit` rule. Follow-up: What happens if `EPG-WEB` and `EPG-APP` share the same Bridge Domain? Intra-BD L2 PBR works too, provided `EPG` classification (`pcTag`) separates them and `L2` contract/PBR rules are applied.',
        difficulty: 'Senior'
      },
      {
        q: 'A CISO demands "guaranteed fail-closed isolation" between Untrusted Partner WAN and EuroForge ERP Production. Why might Two-VRF Routed L3Out satisfy compliance auditors more easily than Single-VRF PBR?',
        a: 'B1-B2: Two-VRF separation guarantees physical and routing-table air-gapping at the VRF RIB/FIB level, whereas Single-VRF PBR relies on TCAM `zoning-rule` redirect actions inside a shared routing domain. Senior Detail: In a Single-VRF PBR model, `VRF-PROD` holds routes to all Bridge Domains; if an engineer accidentally attaches a bypass contract, enables `unenforced` VRF mode, or misconfigures `Preferred Group`, packets could bypass `FW-ALPHA-HA` directly in leaf hardware. With `VRF-PARTNER` and `VRF-PROD` separated by `FW-ALPHA-HA` (`L3OUT-FW-OUT` / `L3OUT-FW-IN`), no ACI route exists between the VRFs except through the physical firewall—providing verifiable, auditor-friendly fail-closed segmentation. Follow-up: What if `FW-ALPHA-HA` needs to inspect east-west between 15 internal tiers? Then VRF sprawl becomes unmanageable and Single-VRF PBR is the pragmatic choice.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 4 to Layer 7 Services Deployment Guide, Release 6.0(x)', url: REFS.aciL4L7Config60 },
      { label: 'Cisco ACI Policy-Based Redirect Service Graph Design White Paper', url: REFS.aciPbrWp }
    ]
  });

  // =========================================================================
  // 6. aci5d3-svc-service-graph-pbr-mechanics
  // =========================================================================
  addTopic(cisco, CAT, SUB_SVC, {
    id: 'aci5d3-svc-service-graph-pbr-mechanics',
    title: 'L4-L7 Service Graph Templates & PBR Mechanics: Hashing, Tracked Nodes & MAC/IP Rewrite',
    level: 'Architect',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace the packet-by-packet data plane of Cisco ACI Policy-Based Redirect (PBR) for FW-ALPHA-HA (10.10.250.10 / 00:50:56:fa:01:10), covering Service Graph templates, MAC rewrite behavior, hashing algorithms, IPSLA health tracking, and release/ASIC caveats.',
    tags: ['PBR', 'Service Graph', 'MAC Rewrite', 'IPSLA', 'vnsSvcRedirectPol', 'Resilient Hashing'],
    overview: 'At the heart of ACI East-West and selective L4-L7 insertion lies **Policy-Based Redirect (`PBR`)** driven by an **L4-L7 Service Graph Template (`vnsAbsGraph`)**. Unlike traditional router PBR (`route-map` next-hop overrides on a single interface), ACI PBR operates inside leaf **CloudScale TCAM (`zoning-rule`)**: when a packet matches `(src_pcTag, dst_pcTag, L4_filter)` with action **`redir`**, the ingress leaf **rewrites the destination MAC** to the firewall’s MAC (`00:50:56:fa:01:10`) while preserving original source and destination IP addresses, then forwards it over iVXLAN to the leaf hosting `FW-ALPHA-HA`.',
    keyConcepts: [
      { term: 'Service Graph Template & Device Mapping (`vnsAbsGraph`, `vnsLDevVip`, `vnsCDev`, `vnsLIf`)', detail: '`vnsLDevVip` defines logical device `FW-ALPHA-HA` (`One-Arm` or `Two-Arm`), `vnsCDev` maps concrete firewall instances (`FW-01`/`FW-02`) to leaf interfaces or vPCs (`Alpha-BL-105/106`), `vnsLIf` binds the encapsulation VLAN (`vlan-250`), and `vnsAbsGraph` links `Consumer` -> `Firewall Node (routMode)` -> `Provider` via a `Service Graph Selection Policy` and `vnsSvcRedirectPol`.' },
      { term: 'Packet Walk & Destination MAC Rewrite (Zero IP Modification)', detail: 'When `EPG-WEB` (`10.101.1.10`) sends `TCP/8443` to `EPG-APP` (`10.102.1.10`), `ALPHA-LEAF-101` performs L3 lookup on `BD-WEB-101` (`10.101.1.1`), hits the `zoning-rule` `redir` action, **rewrites dst MAC** to `00:50:56:fa:01:10` (MAC of `10.10.250.10`), and switches/encapsulates it inside the Service BD (`BD-FW-SVC`, `10.10.250.0/24`) to `FW-ALPHA-HA`. The firewall inspects L3/L4/L7 using original IPs (`10.101.1.10 -> 10.102.1.10`), then routes the packet back out its interface to ACI’s Anycast Gateway MAC (`BD-FW-SVC` `10.10.250.1`), which forwards it to `EPG-APP`!' },
      { term: 'PBR Hashing & Multi-Node Distribution (`hashingAlgorithm`)', detail: 'When `vnsSvcRedirectPol` lists multiple active `vnsRedirectDest` service nodes (`Dest-1`, `Dest-2`), ACI hashes flows across destinations using `sip-dip-proto` (5-tuple/3-tuple symmetric hash), `sip`, or `dip`. Enabling **`resilientHashEnabled`** on CloudScale `EX`/`FX`/`FX3` leaves ensures that when one node fails, only flows hashed to the failed node re-hash, leaving flows on healthy nodes undisturbed.' },
      { term: 'Tracked Service Nodes (`vnsRedirectHealthGroup` + `ipslaMonitoringPol`)', detail: 'Because PBR rewrites L2 MACs blindly, a dead firewall interface creates an instant blackhole unless tracked! Binding `vnsRedirectHealthGroup` + `ipslaMonitoringPol` (`ICMP` or `TCP` probes from the service BD SVI to `10.10.250.10`) lets leaves detect node loss within seconds (`minTxIntvl` / `detectMult`), removing the failed `vnsRedirectDest` from hardware buckets. **Critical Caveat**: If **all** destinations fail health checks, ACI **fails closed** (drops traffic) by default—unless explicit bypass/threshold rules are supported and configured for that release.' }
    ],
    architectureDetails: [
      {
        term: 'Step-by-Step One-Arm PBR Packet Walk in EuroForge DC-ALPHA',
        title: 'Step-by-Step One-Arm PBR Packet Walk in EuroForge DC-ALPHA',
        detail: 'Data-Plane Rewrite & Return Path (`Node 111` -> `FW-ALPHA-HA` -> `Node 112`):\n```\n1. EPG-WEB (10.101.1.10) --[DstMAC=AnycastGW, DstIP=10.102.1.10:8443]--> ALPHA-LEAF-101 (Node 111)\n2. Node 111 hits TCAM zoning-rule: sclass(WEB) -> dclass(APP) TCP/8443 => ACTION: REDIR (PBR-FW-ALPHA-HA)\n3. Node 111 rewrites SrcMAC=BD-FW-SVC_GW, DstMAC=00:50:56:fa:01:10 (IPs UNCHANGED!) -> iVXLAN to BL-105\n4. FW-ALPHA-HA (10.10.250.10) inspects TCP/8443, routes back -> [DstMAC=AnycastGW(10.10.250.1), DstIP=10.102.1.10]\n5. BL-105 sees packet FROM FW-pcTag/BD-FW-SVC -> zoning-rule PERMIT to EPG-APP -> delivers to Node 112!\n```'
      },
      {
        term: 'Hardware & APIC Release Caveats for PBR',
        title: 'Hardware & APIC Release Caveats for PBR',
        detail: 'Always check release/ASIC matrices before deploying advanced PBR options: (1) Gen-1 (`-E`/non-CloudScale) leaves lack full `Symmetric PBR` and `Resilient Hashing` compared to `EX`/`FX`/`FX2`/`FX3`/`GX`; (2) `Pod-Aware PBR` (`programLocalPodOnly` in Multi-Pod) requires `APIC 4.2+/5.x/6.x` and local service nodes per Pod; (3) `vnsSvcRedirectPol` destination IP (`10.10.250.10`) must exist in the Service BD subnet (`BD-FW-SVC`) and be actively learned in `epm` (avoid firewalls that drop ARP or stay completely silent—enable IPSLA probes to keep ARP/endpoint warm!).'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Verify `FW-ALPHA-HA` accepts **one-arm routing** (packet enters and exits same interface/VLAN without triggering firewall anti-spoofing / RPF drops), ensure `BD-FW-SVC` has a valid Anycast Gateway (`10.10.250.1/24`), and confirm `ipslaMonitoringPol` (`ICMP`/`TCP`) passes firewall management/interface policy! Operational Risk: If `FW-ALPHA-HA` blocks IPSLA ICMP/TCP probes to `10.10.250.10`, ACI marks the healthy firewall `Down` in `show service redir health-group` and immediately **drops all redirected production traffic** (fail-closed)!'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture `configExportP` before deploying `vnsAbsGraph` and `vnsSvcRedirectPol`. During an incident caused by broken IPSLA health probes or Service Graph miswiring, either (1) temporarily unbind `vnsRedirectHealthGroup` from `vnsRedirectDest` if `FW-ALPHA-HA` is confirmed healthy but blocking probes, or (2) detach `vzRsSubjGraphAtt` from the contract subject (with security sign-off) to restore direct leaf TCAM forwarding instantly.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect PBR Redirect Policy, IPSLA Health Group & REST JSON Payload on APIC (Simulated evidence)',
        label: 'Inspect PBR Redirect Policy, IPSLA Health Group & REST JSON Payload on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Query PBR redirect policy and health tracking on APIC-ALPHA-01
moquery -c vnsSvcRedirectPol -f 'vns.SvcRedirectPol.name=="PBR-FW-ALPHA-HA"'
moquery -c vnsRedirectDest -f 'vns.RedirectDest.dn*"PBR-FW-ALPHA-HA"'
moquery -c vnsRedirectHealthGroup -f 'vns.RedirectHealthGroup.dn*"TEN-PRODUCTION"'
moquery -c ipslaMonitoringPol -f 'ipsla.MonitoringPol.dn*"TEN-PRODUCTION"'`
      },
      {
        title: 'Verify Hardware PBR Redirect Buckets, Health Status & TCAM Rules on Leaf (Simulated evidence)',
        label: 'Verify Hardware PBR Redirect Buckets, Health Status & TCAM Rules on Leaf (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify hardware redirect table, IPSLA probe status, and redir zoning-rule on Node 111 / Node 115
show service redir info
show service redir health-group
show endpoint ip 10.10.250.10
show zoning-rule scope 2818049 | grep -i redir`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `vnsSvcRedirectPol` `PBR-FW-ALPHA-HA` displays `hashingAlgorithm: sip-dip-proto` and `resilientHashEnabled: yes`; on `Node 111`, `show service redir info` shows destination `10.10.250.10` (`00:50:56:fa:01:10`) in `Up` state via `show service redir health-group`, and `show zoning-rule` confirms `redir` action for `CON-WEB-TO-APP`.',
    comparisonTable: {
      title: 'ACI Service Graph Insertion Modes: One-Arm PBR vs Two-Arm PBR vs L2 Transparent',
      headers: ['Architecture Attribute', 'One-Arm PBR (Routed)', 'Two-Arm PBR (Routed)', 'L2 Transparent (GoThrough / Wire)'],
      rows: [
        ['Firewall Interfaces Used', 'Single logical VLAN/trunk interface', 'Two interfaces (Consumer BD + Provider BD)', 'L2 bridge pair (no L3 IP on FW data ports)'],
        ['NAT Support on Firewall', 'Limited (SNAT breaks return PBR symmetry)', 'Supported cleanly (separate In/Out BDs)', 'Not supported (L2 bump-in-the-wire)'],
        ['Bridge Domain & Subnet Design', 'Single Service BD (BD-FW-SVC)', 'Two Service BDs (BD-FW-IN + BD-FW-OUT)', 'Requires GoThrough BD stitching per pair'],
        ['Health Tracking (IPSLA)', 'Supported (tracks 10.10.250.10 VIP)', 'Supported on both consumer & provider legs', 'Limited (no L3 IP on FW to probe via IPSLA)'],
        ['Recommended EuroForge Pattern', 'Preferred for East-West FW-ALPHA-HA PBR', 'Use when NGFW NAT or strict In/Out zones needed', 'Legacy/specialized IDS or L2 appliance only']
      ]
    },
    troubleshooting: [
      {
        symptom: 'CON-WEB-TO-APP traffic drops completely after enabling vnsRedirectHealthGroup on PBR-FW-ALPHA-HA',
        causes: [
          '`FW-ALPHA-HA` interface `10.10.250.10` drops ICMP echo or TCP probe packets from the ACI Service BD Anycast Gateway (`10.10.250.1`), causing IPSLA to declare the firewall `Down`.',
          '`BD-FW-SVC` has no SVI IP configured (or `Unicast Routing` disabled), leaving the leaf unable to source IPSLA probes.'
        ],
        resolution: [
          'Run `show service redir health-group` on `Node 115` (`ALPHA-BL-105`) to check probe state (`Up` vs `Down`).',
          'Permit ICMP/TCP probe traffic from `10.10.250.1` (and individual leaf/pervasive probe IPs if applicable) on `FW-ALPHA-HA` interface management profile, and verify `BD-FW-SVC` has `Unicast Routing = enabled` with `10.10.250.1/24`.'
        ]
      },
      {
        symptom: 'PBR zoning-rule exists on Node 111, but show service redir info lists destination 10.10.250.10 as "MAC unresolved" or unresolved drop',
        causes: [
          'The MAC address `00:50:56:fa:01:10` configured in `vnsRedirectDest` does not match the actual MAC learned in `epm`, or `FW-ALPHA-HA` is silent and aged out of `epm`.',
          'The static/VMM port binding for `FW-ALPHA-HA` (`vlan-250`) is missing on `Node 115/116`.'
        ],
        resolution: [
          'Verify `show endpoint ip 10.10.250.10` on `Node 115` and compare the learned MAC with `vnsRedirectDest` `mac` attribute.',
          'Check `vnsLIf` / concrete interface binding on `Node 115/116` and confirm `FW-ALPHA-HA` responds to ARP from `10.10.250.1`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing PBR MAC Rewrite, IPSLA Health Groups, and Redir Zoning-Rules',
      objectives: [
        'Examine `vnsSvcRedirectPol`, `vnsRedirectDest`, and `vnsRedirectHealthGroup` MOs for `FW-ALPHA-HA`.',
        'Verify `show service redir info` and `show zoning-rule` hardware `redir` state on `Node 111` and `Node 115`.'
      ],
      steps: [
        'Query `vnsSvcRedirectPol` and `vnsRedirectDest` on `APIC-ALPHA-01` to inspect `10.10.250.10` / `00:50:56:fa:01:10` and `sip-dip-proto` hash settings.',
        'Run `show service redir info` and `show service redir health-group` on `Node 115` to confirm `Up` tracking state.',
        'Trace `show zoning-rule scope <vrf-vnid>` on `Node 111` to identify forward and reverse `redir` entries for `CON-WEB-TO-APP`.'
      ]
    },
    interviewQA: [
      {
        q: 'In Cisco ACI Policy-Based Redirect (PBR), what fields in the packet header are rewritten by the leaf switch, and what stays untouched?',
        a: 'B1-B2: The ingress leaf rewrites only the Layer 2 source and destination MAC addresses to send the packet to the service node MAC (`00:50:56:fa:01:10`), leaving the original source and destination IP addresses completely untouched. Senior Detail: Because `EPG-WEB` (`10.101.1.10`) sends packets destined to `EPG-APP` (`10.102.1.10`), preserving L3 IPs allows `FW-ALPHA-HA` to evaluate true source-to-destination IP security policies and App-ID rules without NAT distortion. On the return from `FW-ALPHA-HA` back to the `BD-FW-SVC` gateway MAC, ACI routes to `10.102.1.10` via normal VRF FIB lookup and egress `zoning-rule`. Follow-up: Why must the destination MAC in `vnsRedirectDest` exactly match `FW-ALPHA-HA`’s data MAC? Because the leaf programs that MAC directly into the hardware rewrite table (`redir`).',
        difficulty: 'Foundation'
      },
      {
        q: 'What happens by default in ACI PBR if all service nodes inside `vnsRedirectHealthGroup` fail their IPSLA health probes?',
        a: 'B1-B2: ACI PBR fails closed by default—meaning traffic matching the `redir` contract rule is dropped rather than bypassing the firewall. Senior Detail: Once `ipslaMonitoringPol` marks every `vnsRedirectDest` (`10.10.250.10`) `Down`, the leaf removes active rewrite buckets so traffic cannot reach a dead firewall, and does NOT fall back to direct `permit` forwarding by default (preventing security policy bypass!). Only explicit designs using threshold/fallback configurations (in supported APIC versions where bypass is deliberately chosen for non-security ADCs) behave differently. Follow-up: What common firewall setting causes false-positive PBR blackholes? Blocking ICMP or TCP IPSLA probes sourced from `BD-FW-SVC` (`10.10.250.1`) on the firewall’s data interface!',
        difficulty: 'Intermediate'
      },
      {
        q: 'Explain how `Resilient Hashing` (`resilientHashEnabled`) prevents mass TCP resets in a multi-node Active/Active PBR pool when one firewall fails.',
        a: 'B1-B2: Without Resilient Hashing, losing one of N firewalls changes the modulo divisor from N to N-1, re-hashing almost every flow across the surviving firewalls and breaking stateful TCP sessions; Resilient Hashing moves ONLY the flows that were mapped to the failed node. Senior Detail: Supported on CloudScale `EX`/`FX`/`FX2`/`FX3`/`GX` leaves, `resilientHashEnabled` uses a 256-bucket (or fixed-size) consistent hash table in hardware. When `FW-02` fails IPSLA health checks, buckets pointing to `FW-01` remain untouched so existing `FW-01` sessions experience zero interruption, while only `FW-02`’s buckets fail over to `FW-01`. Follow-up: Does Resilient Hashing alone save `FW-02`’s existing TCP sessions on `FW-01`? Only if `FW-01` and `FW-02` synchronize stateful session tables over an HA/cluster state link.',
        difficulty: 'Senior'
      },
      {
        q: 'In a Multi-Pod EuroForge design (DC-ALPHA Pod 1 + DC-BETA Pod 2), why should you enable `Pod-Aware PBR` (`programLocalPodOnly`) when deploying PBR firewalls in both Pods?',
        a: 'B1-B2: Without Pod-Aware PBR, a leaf in DC-BETA (`Pod 2`) can hash and hairpin East-West traffic across the Multi-Pod IPN to `FW-ALPHA-HA` in DC-ALPHA (`Pod 1`) and back, wasting WAN/IPN bandwidth and adding latency. Senior Detail: Supported on CloudScale leaves (`APIC 4.2+/5.x/6.x`), `programLocalPodOnly` restricts each Pod’s leaf PBR redirect table to `vnsRedirectDest` nodes located inside the same Pod—keeping `Pod 2` East-West inspection local to `FW-BETA-HA` and `Pod 1` local to `FW-ALPHA-HA`, while falling back across the IPN only if local Pod nodes fail (when configured with cross-pod fallback/threshold). Follow-up: What risk arises if a flow starts in `Pod 1` (`FW-ALPHA-HA`) and vMotions to `Pod 2` (`FW-BETA-HA`) without state sync across Pods? Asymmetric stateful drops—so either sync state across Pods or disable `programLocalPodOnly` for stretched clusters.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Policy-Based Redirect Service Graph Design White Paper', url: REFS.aciPbrWp },
      { label: 'Cisco APIC Layer 4 to Layer 7 Services Deployment Guide, Release 6.0(x)', url: REFS.aciL4L7Config60 }
    ]
  });

  // =========================================================================
  // 7. aci5d3-svc-stateful-symmetry-pbr-clusters
  // =========================================================================
  addTopic(cisco, CAT, SUB_SVC, {
    id: 'aci5d3-svc-stateful-symmetry-pbr-clusters',
    title: 'Stateful Inspection Symmetry With FW-ALPHA-HA: Active/Standby, Active/Active & Dual-Context Caveats',
    level: 'Architect',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Guarantee bidirectional stateful firewall symmetry across ACI PBR deployments for EuroForge FW-ALPHA-HA, evaluating Active/Standby VIP vs Active/Active symmetric hashing, NAT/fragmentation hazards, and L3Out/dual-context PBR loops.',
    tags: ['Stateful Symmetry', 'FW-ALPHA-HA', 'Active-Standby', 'Active-Active', 'Symmetric PBR', 'NAT Hazard'],
    overview: 'A stateless packet broker forgives asymmetric paths; a stateful NGFW (`FW-ALPHA-HA`) drops `SYN-ACK` and mid-flow TCP segments immediately if forward (`EPG-WEB -> EPG-APP`) and reverse (`EPG-APP -> EPG-WEB`) packets land on different firewall nodes or bypass the firewall in one direction. Achieving **100% stateful symmetry** with ACI PBR requires aligning the **contract direction (`Apply Both Directions` + `Reverse Filter Ports`)**, **PBR hashing symmetry**, **firewall HA mode (`Active/Standby` vs `Active/Active`)**, and **no-loop Service BD design**.',
    keyConcepts: [
      { term: 'Active/Standby `FW-ALPHA-HA` (Single VIP + Shared Virtual MAC)', detail: 'EuroForge’s baseline (`10.10.250.10` / `00:50:56:fa:01:10`) uses an Active/Standby HA pair presenting **one** `vnsRedirectDest` to ACI. Both forward and return traffic always hit the exact same active firewall unit (`FW-ALPHA-01`); on HA failover, `FW-ALPHA-02` assumes `10.10.250.10` + `00:50:56:fa:01:10`, sends GARP to refresh `ALPHA-BL-105/106` `epm`, and preserves active sessions via state sync—eliminating multi-node hash asymmetry.' },
      { term: 'Active/Active Multi-Node PBR Pool Hazards (Hash, Fragments & NAT)', detail: 'Putting two independent firewalls (`Dest-1`, `Dest-2`) in `vnsSvcRedirectPol` relies on **Symmetric Hashing (`sip-dip-proto`)** so `(A->B)` and `(B->A)` hash identically. **Three classic traps break symmetry**: (1) **SNAT** on the firewall changes the IP on return traffic so `(NAT_IP->B)` hashes to the wrong firewall; (2) **IP Fragmentation** strips L4 ports from trailing fragments, causing 5-tuple hash to fall back to L3 and hit a different node; (3) **Vendor A/A Clustering without full state sync** drops flows during `Dest-1` failure.' },
      { term: 'Bidirectional Contract & No-Loop Service Graph Semantics', detail: 'In `CON-WEB-TO-APP`, enabling **`Apply Both Directions`** and **`Reverse Filter Ports`** on `vzSubj` ensures APIC programs **two** `redir` TCAM rules: `(EPG-WEB -> EPG-APP, dst=8443)` and `(EPG-APP -> EPG-WEB, src=8443)`! Crucially, APIC uses internal shadow/service `pcTag` rules (or Two-Arm Consumer/Provider BDs) so packets *exiting* `FW-ALPHA-HA` back into `BD-FW-SVC` match a `permit` rule to `EPG-APP` rather than looping back into `redir` indefinitely.' },
      { term: 'Dual-Context / L3Out-to-EPG & Multi-Node Chaining Caveats', detail: 'When chaining `EXTEPG-CORP-WAN` (`L3OUT-WAN-BGP`) -> `FW-ALPHA-HA` -> `EPG-WEB` (or chaining `FW` -> `F5 ADC`), **Two-Arm PBR** (or dedicated transit BDs) is often safer if NAT occurs on either node. Watch hardware/APIC release limits: `L3Out-to-L3Out` PBR (`Transit` routing through PBR) and `vzAny` + PBR combinations carry specific ASIC (`EX`/`FX`+ vs Gen1) and APIC release (`4.2+/5.x/6.x`) caveats—never assume arbitrary `vzAny` + PBR + `L3Out` chaining works without checking the exact release guide.' }
    ],
    architectureDetails: [
      {
        term: 'Symmetry Proof: Forward & Reverse PBR TCAM Rules on Leaf ASIC',
        title: 'Symmetry Proof: Forward & Reverse PBR TCAM Rules on Leaf ASIC',
        detail: 'Bidirectional Symmetry in `VRF-PROD` (`CON-WEB-TO-APP` -> `FW-ALPHA-HA`):\n```\nForward:  EPG-WEB (10.101.1.10:51234) --> EPG-APP (10.102.1.10:8443)\n  [Node 111] zoning-rule: sclass(WEB) dclass(APP) dport=8443 => REDIR (10.10.250.10)\n  [FW-ALPHA-HA] Inspects -> routes back -> [Node 115] zoning-rule: sclass(FW-Svc) dclass(APP) => PERMIT\n\nReverse:  EPG-APP (10.102.1.10:8443)  --> EPG-WEB (10.101.1.10:51234)\n  [Node 112] zoning-rule: sclass(APP) dclass(WEB) sport=8443 => REDIR (10.10.250.10)\n  [FW-ALPHA-HA] Matches established session -> routes back -> [Node 115] PERMIT to EPG-WEB!\n```'
      },
      {
        term: 'Why `Unicast Routing` & `Limit IP Learning` Matter on Service BDs',
        title: 'Why `Unicast Routing` & `Limit IP Learning` Matter on Service BDs',
        detail: 'For One-Arm PBR (`BD-FW-SVC`), `Unicast Routing` MUST be enabled with an SVI (`10.10.250.1/24`) so ACI answers ARP from `FW-ALPHA-HA` and sends IPSLA probes. Conversely, if `FW-ALPHA-HA` performs proxy-ARP or NAT in Two-Arm mode, `Limit IP Learning to Subnet` on `BD-FW-SVC` prevents ACI from erroneously learning external `10.101.x.x` client IPs on the firewall’s port (`epm` IP hijacking!).'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm `Apply Both Directions` + `Reverse Filter Ports` on the contract subject, verify `FW-ALPHA-HA` performs zero SNAT on One-Arm PBR flows (or switch to Two-Arm / Routed L3Out), and confirm `Limit IP Learning to Subnet` is enabled on `BD-FW-SVC`. Operational Risk: Missing the reverse `redir` rule (unidirectional contract) sends `SYN` through `FW-ALPHA-HA` while `SYN-ACK` bypasses the firewall directly to `EPG-WEB`—causing `FW-ALPHA-HA` to drop all subsequent `ACK` packets (`tcp-non-syn` / asymmetric state drop) and breaking applications invisibly.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: If asymmetric drops appear immediately after adding a second active node to `vnsSvcRedirectPol` or enabling `L3Out` PBR, remove the second `vnsRedirectDest` (collapsing to single Active/Standby VIP `10.10.250.10`) or disable `Symmetric`/`5-tuple` mismatching rules while keeping `configExportP` snapshots ready to revert `vnsAbsGraph` cleanly.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify Bidirectional Contract Filters, Hashing Algorithm & Service BD Flags on APIC (Simulated evidence)',
        label: 'Verify Bidirectional Contract Filters, Hashing Algorithm & Service BD Flags on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Check vzSubj bidirectional/reverse flags, PBR symmetric hash, and BD-FW-SVC learning limits
moquery -c vzSubj -f 'vz.Subj.dn*"CON-WEB-TO-APP"'
moquery -c vnsSvcRedirectPol -f 'vns.SvcRedirectPol.name=="PBR-FW-ALPHA-HA"'
moquery -c fvBD -f 'fv.BD.name=="BD-FW-SVC"'
moquery -c actrlRule -f 'actrl.Rule.action=="redir"'`
      },
      {
        title: 'Inspect Forward/Reverse Redir Zoning-Rules & PBR Bucket Hash on Leaf (Simulated evidence)',
        label: 'Inspect Forward/Reverse Redir Zoning-Rules & PBR Bucket Hash on Leaf (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify both WEB->APP and APP->WEB have redir rules and check service redir bucket distribution
show zoning-rule scope 2818049 | grep -E "redir|10938|10939"
show service redir info
show service redir bucket
show endpoint ip 10.10.250.10`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `vzSubj` shows `consMatchT: AtleastOne`, `revFltPorts: yes`; `show zoning-rule` on `Node 111` prints paired `redir` entries (`WEB->APP dport 8443` and `APP->WEB sport 8443`), and `show service redir bucket` maps all buckets deterministically to `10.10.250.10` (`FW-ALPHA-HA`).',
    comparisonTable: {
      title: 'FW-ALPHA-HA HA & Clustering Topologies Under ACI PBR',
      headers: ['Firewall HA Topology', 'PBR Destinations', 'Flow Symmetry Guarantee', 'NAT Compatibility', 'Operational Recommendation'],
      rows: [
        ['Active/Standby Single VIP (10.10.250.10)', '1 Dest (Shared VIP + vMAC)', '100% deterministic (1 active node)', 'Two-Arm OK; avoid SNAT in One-Arm', 'Default EuroForge baseline'],
        ['Active/Active Pool (Independent FWs)', '2+ Dests (sip-dip-proto hash)', 'Breaks on SNAT, fragments, or no state-sync', 'Breaks One-Arm PBR return hash', 'Use only if stateless/synced + no NAT'],
        ['Vendor Spanned EtherChannel Cluster', '1 Cluster VIP + vPC Spanned', 'Vendor cluster handles cross-node state', 'Requires vendor cluster support', 'Complex; test specific APIC/FW matrix'],
        ['Dual-Context / Multi-Pod Local PBR', 'Local VIP per Pod (programLocalPodOnly)', 'Asymmetric if VM vMotions across Pods', 'Needs cross-Pod NAT isolation', 'Only with Pod-pinned workloads or state sync']
      ]
    },
    troubleshooting: [
      {
        symptom: 'TCP SYN from EPG-WEB hits FW-ALPHA-HA and reaches EPG-APP, but connections hang and FW-ALPHA-HA logs "out-of-state / non-SYN TCP drop"',
        causes: [
          'The contract subject `vzSubj` has `Apply Both Directions` disabled (unidirectional) or `Reverse Filter Ports` disabled, so `EPG-APP -> EPG-WEB` bypasses PBR.',
          'In an Active/Active PBR pool, `hashingAlgorithm` is set to `dest-ip` (`dip`) instead of symmetric `sip-dip-proto` (`src-dst-ip`), sending forward to `FW-01` and return to `FW-02`.'
        ],
        resolution: [
          'Inspect `show zoning-rule` on `Node 111/112` to verify **both** directions have `action: redir` (not `permit` in reverse).',
          'Enable `Apply Both Directions` + `Reverse Filter Ports` on `vzSubj`, or verify `hashingAlgorithm: sip-dip-proto` on `vnsSvcRedirectPol`.'
        ]
      },
      {
        symptom: 'Enabling SNAT on FW-ALPHA-HA inside a One-Arm PBR Service Graph breaks return connectivity immediately',
        causes: [
          'When `FW-ALPHA-HA` SNATs `10.101.1.10` to a NAT pool IP (e.g., `10.10.250.50`) inside `BD-FW-SVC`, `EPG-APP` replies to `10.10.250.50` rather than `10.101.1.10` (`EPG-WEB` `pcTag`), bypassing or confusing the `APP->WEB` PBR rule.',
          'In Active/Active pools, translated IPs also alter the PBR hash tuple.'
        ],
        resolution: [
          'Disable SNAT for east-west One-Arm PBR flows (original IPs remain intact so `APP->WEB` matches the reverse PBR rule).',
          'If NAT is mandatory (e.g., overlapping partner IPs), move `FW-ALPHA-HA` to a **Two-Arm** Service Graph or **Two-VRF Routed `L3Out`** design.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Auditing Bidirectional PBR Symmetry and Preventing One-Arm Firewall Loops',
      objectives: [
        'Verify paired forward and reverse `redir` `zoning-rule` entries for `CON-WEB-TO-APP` in `VRF-PROD`.',
        'Identify `Limit IP Learning to Subnet` and `Unicast Routing` flags on `BD-FW-SVC`.'
      ],
      steps: [
        'Inspect `vzSubj` under `CON-WEB-TO-APP` via `moquery` to confirm `revFltPorts: yes` and `Apply Both Directions`.',
        'Run `show zoning-rule scope 2818049` on `Node 111` to verify both `(WEB -> APP)` and `(APP -> WEB)` resolve to `redir`.',
        'Verify `BD-FW-SVC` (`10.10.250.1/24`) has `limitIpLearnToSubnet: yes` so external or client IPs are never mislearned on `Node 115` firewall ports.'
      ]
    },
    interviewQA: [
      {
        q: 'Why does a One-Arm PBR Service Graph require `Apply Both Directions` and `Reverse Filter Ports` on the ACI Contract Subject?',
        a: 'B1-B2: Without both flags enabled, only client-to-server (`EPG-WEB -> EPG-APP`) packets are redirected to `FW-ALPHA-HA`, while server-to-client (`EPG-APP -> EPG-WEB`) return packets route straight back through ACI Anycast Gateway—causing stateful firewall drops. Senior Detail: Enabling `Apply Both Directions` generates the reverse rule, and `Reverse Filter Ports` swaps source/destination ports (`dport=8443` becomes `sport=8443`) so `EPG-APP` replies also match `action: redir` to `10.10.250.10`. Follow-up: Once `FW-ALPHA-HA` inspects the packet and sends it back into `BD-FW-SVC`, why doesn’t the leaf redirect it back to `FW-ALPHA-HA` in an infinite loop? Because APIC assigns a distinct internal service/shadow `pcTag` rule for post-firewall egress toward the target EPG.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why does Source NAT (SNAT) break One-Arm PBR symmetry, and what happens if IP fragmentation occurs in an Active/Active PBR pool?',
        a: 'B1-B2: SNAT alters the packet’s source IP so return traffic no longer addresses `EPG-WEB` (`pcTag`) or hashes to the same firewall, while IP fragmentation strips TCP/UDP ports from trailing fragments and changes the hash bucket. Senior Detail: In One-Arm PBR, `EPG-APP` replies to `10.101.1.10` (`EPG-WEB`), which matches the reverse `zoning-rule` `(APP -> WEB) redir`; if `FW-ALPHA-HA` translated `10.101.1.10` to a FW pool IP, the reverse `zoning-rule` between `APP` and `WEB` never fires cleanly. For fragmentation in an Active/Active pool using 5-tuple (`sip-dip-proto` with ports) hash, fragment 1 has L4 ports while fragment 2 lacks them—sending fragment 2 to the wrong firewall! Either enforce L3-only symmetric hash (`sip-dip`), avoid Active/Active independent pools, or raise path MTU (`9000` inside fabric). Follow-up: What fixes NAT + Firewall cleanly? Two-Arm Service Graph or Two-VRF Routed `L3Out`.',
        difficulty: 'Intermediate'
      },
      {
        q: 'How does `Limit IP Learning to Subnet` on BD-FW-SVC protect EuroForge DC-ALPHA during Two-Arm or proxy-ARP firewall deployments?',
        a: 'B1-B2: Enabling `Limit IP Learning to Subnet` prevents the leaf from learning client or external IP addresses (`10.101.1.10`, `172.16.x.x`) on the firewall’s service port, stopping ACI `epm` from thinking the server moved to the firewall leaf. Senior Detail: When `FW-ALPHA-HA` routes or proxies traffic back into `BD-FW-SVC` (`10.10.250.0/24`), packets carry source IP `10.101.1.10` (`EPG-WEB`’s IP) but arrive on `Node 115` (`FW-ALPHA-HA`’s port)! Without `Limit IP Learning to Subnet` on `BD-FW-SVC`, `Node 115` could learn `10.101.1.10` in its local `epm` table and poison COOP, hijacking `EPG-WEB` traffic away from `Node 111`. Follow-up: Is `Limit IP Learning to Subnet` enabled by default on new Bridge Domains in APIC `6.0(x)`? Yes, though legacy imported BDs must always be audited.',
        difficulty: 'Senior'
      },
      {
        q: 'An architect proposes a single `vzAny` contract with a PBR Service Graph in VRF-PROD so "every EPG is automatically inspected by FW-ALPHA-HA." What risks and caveats do you raise in design review?',
        a: 'B1-B2: Applying PBR to `vzAny` forces even high-bandwidth storage, backup, and internal DB traffic through the firewall, risks saturating `FW-ALPHA-HA`, and hits strict ASIC/release caveats around `vzAny` + `L3Out` + PBR interactions. Senior Detail: First, `CON-APP-TO-DB` replication and backup streams (`Gbps`) will overwhelm `FW-ALPHA-HA` CPU and interfaces (`10G/25G`), introducing latency and packet drops across ERP tiers. Second, `vzAny` + PBR in `VRF-PROD` interacts delicately with `L3OUT-WAN-BGP` (`EXTEPG` `0.0.0.0/0` overlap), `BD-SHARED-DNS-AD` shared services, and `BD-FW-SVC` itself (requiring careful `Preferred Group` or explicit bypasses so the firewall doesn’t redirect its own management/HA/DNS flows!). Third, verify exact APIC `6.0(x)` release limits for `vzAny` + PBR + `L3Out`. Best practice: apply PBR selectively to targeted inter-tier contracts (`CON-WEB-TO-APP`, `CON-WAN-TO-WEB`), not blanket `vzAny`. Follow-up: How can you inspect `vzAny` bypasses if required? Use higher-priority `permit` filters or separate unprotected VRFs.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Policy-Based Redirect Service Graph Design White Paper', url: REFS.aciPbrWp },
      { label: 'Cisco APIC Layer 4 to Layer 7 Services Deployment Guide, Release 6.0(x)', url: REFS.aciL4L7Config60 }
    ]
  });

  // =========================================================================
  // 8. aci5d3-svc-f5-adc-load-balancer-integration
  // =========================================================================
  addTopic(cisco, CAT, SUB_SVC, {
    id: 'aci5d3-svc-f5-adc-load-balancer-integration',
    title: 'Load Balancer (F5 BIG-IP) Integration: Two-Arm vs One-Arm SNAT vs DSR vs PBR Service Graph',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Architect F5 BIG-IP Application Delivery Controller (ADC) integration in EuroForge DC-ALPHA across Two-Arm Inline, One-Arm SNAT, Direct Server Return (DSR), and One-Arm PBR Service Graph topologies, accounting for BGP RHI and ACI endpoint learning traps.',
    tags: ['F5 BIG-IP', 'ADC', 'SNAT', 'DSR', 'BGP RHI', 'Service Graph'],
    overview: 'Integrating an Application Delivery Controller (**F5 BIG-IP**) into Cisco ACI differs fundamentally from integrating a transparent firewall because an ADC terminates client TCP/TLS sessions at a **Virtual IP (VIP)** and opens backend connections to **Pool Members (`EPG-WEB` / `EPG-APP`)**. Choosing between **Two-Arm Inline**, **One-Arm with SNAT**, **Direct Server Return (DSR / nPath)**, and **One-Arm PBR Service Graph** hinges on three engineering constraints: preserving client source IP, preventing backend servers from bypassing the ADC via ACI’s **Distributed Anycast Gateway**, and avoiding **ACI Rogue Endpoint (`epm`)** collisions.',
    keyConcepts: [
      { term: 'Two-Arm Inline vs One-Arm with SNAT (AutoMap / SNAT Pool)', detail: 'In **Two-Arm Inline**, F5 sits between an External BD (`BD-ADC-EXT`) and Internal BD (`BD-WEB-101`), acting as the servers’ default gateway so client IPs stay intact without SNAT—at the cost of removing ACI’s Anycast Gateway (`10.101.1.1`) for those servers. In **One-Arm SNAT**, F5 resides in a single service BD (`BD-ADC-SVC` `10.10.251.0/24`), advertises VIPs via **BGP Route Health Injection (RHI)** over an `L3Out`, and translates client source IPs to an F5 SNAT Pool so `EPG-WEB` replies back to F5 instead of routing directly to the client via `10.101.1.1`.' },
      { term: 'One-Arm PBR Without SNAT (Service Graph Insertion)', detail: 'To preserve true client source IP **while keeping** `10.101.1.1` Anycast Gateway on `EPG-WEB` servers, ACI **One-Arm PBR** intercepts return traffic from `EPG-WEB` (`port 8443/443`) toward consumers (`EXTEPG-CORP-WAN` / `EPG-CLIENT`) and redirects it back to F5 (`vnsSvcRedirectPol`). **Caveat**: Requires meticulous contract directionality (`Provider` VIP EPG/L3Out vs `EPG-WEB`) and careful handling when F5 VIPs sit in a different subnet from `BD-ADC-SVC`.' },
      { term: 'Direct Server Return (DSR / nPath) & ACI Endpoint Learning Trap', detail: 'In **DSR**, F5 receives requests on VIP `10.100.1.10` and forwards packets at L2 (rewriting dst MAC only) to `EPG-WEB` servers that hold `10.100.1.10/32` on loopback (`lo0`). Servers reply directly via ACI Anycast Gateway (`10.101.1.1`), bypassing F5 on high-bandwidth egress. **Critical ACI Trap**: Both F5 and multiple servers now source packets with IP `10.100.1.10`, triggering ACI **IP move / Duplicate IP / Rogue Endpoint** flaps unless `BD-WEB-101` disables **IP Data-Plane Learning** (`ipDpLearn: disabled`) or DSR VIPs are isolated carefully!' },
      { term: 'BGP Route Health Injection (RHI) & Anycast ADC VIPs', detail: 'Rather than stretching a Bridge Domain for VIPs, modern F5-in-ACI designs inject active VIP `/32` prefixes (`10.100.1.10/32`) into `VRF-PROD` over **eBGP/iBGP (`L3OUT-ADC-BGP`)** with `BFD` fast failover. When a pool goes down, F5 withdraws the `/32` VIP via BGP RHI, shifting traffic immediately to standby or DC-BETA (`Pod 2`) ADCs.' }
    ],
    architectureDetails: [
      {
        term: 'One-Arm SNAT + BGP RHI vs One-Arm PBR (Client IP Preserved)',
        title: 'One-Arm SNAT + BGP RHI vs One-Arm PBR (Client IP Preserved)',
        detail: 'F5 BIG-IP Topologies in EuroForge `DC-ALPHA` (`VRF-PROD`):\n```\nONE-ARM SNAT + BGP RHI (Simplest)             ONE-ARM PBR (No SNAT, Client IP Intact)\n[Client] -> [F5 VIP 10.100.1.10/32 (RHI)]      [Client] -> [F5 VIP 10.100.1.10]\n   | (SNAT SrcIP -> 10.10.251.50)                 | (Orig Client SrcIP Preserved)\n[EPG-WEB 10.101.1.10] (GW=10.101.1.1)          [EPG-WEB 10.101.1.10] (GW=10.101.1.1)\n   | Replies to 10.10.251.50 -> F5!               | Replies to Client -> Leaf PBR REDIR -> F5!\n* Use X-Forwarded-For for logs                 * Zero server GW change; zero SNAT\n```'
      },
      {
        term: 'DSR Data-Plane Learning Caveat on CloudScale Leaves',
        title: 'DSR Data-Plane Learning Caveat on CloudScale Leaves',
        detail: 'In Cisco ACI, leaf ASICs perform **IP Data-Plane Learning** on incoming packets by default. Under DSR, when `Server-1` (`Node 111`) and `Server-2` (`Node 112`) send outbound responses with `SrcIP = 10.100.1.10` (loopback VIP), ACI’s `epm` sees `10.100.1.10` jumping between `Node 111` (`MAC-1`), `Node 112` (`MAC-2`), and F5 (`MAC-F5`). Mitigations: disable `ipDpLearn` on that BD (relying solely on ARP/GARP control-plane learning) AND configure servers not to ARP for `lo0` VIP (`arp_ignore=1`, `arp_announce=2`), or avoid DSR in favor of One-Arm SNAT + `X-Forwarded-For` / `PROXY` protocol.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm whether backend apps require L3 source IP visibility (`TCP` non-HTTP apps) vs `X-Forwarded-For` (`HTTP/HTTPS`); verify `Limit IP Learning to Subnet` is enabled on `BD-ADC-SVC`; and validate `L3OUT-ADC-BGP` `route-map` filters so F5 RHI only advertises authorized `/32` VIPs. Operational Risk: Deploying DSR on a standard ACI Bridge Domain with `ipDpLearn` enabled triggers fabric-wide IP flapping and Rogue Endpoint blackholing across the VIP!'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: If One-Arm PBR return redirection drops backend responses from `EPG-WEB`, temporarily enable **SNAT AutoMap** on the F5 Virtual Server (which forces symmetric return directly to F5’s Self-IP via `VRF-PROD` routing) and detach `vzRsSubjGraphAtt` from the contract—restoring application availability in under 30 seconds while preserving `X-Forwarded-For` headers.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect F5 Service BD Endpoint Learning Flags & BGP RHI L3Out on APIC (Simulated evidence)',
        label: 'Inspect F5 Service BD Endpoint Learning Flags & BGP RHI L3Out on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify BD-ADC-SVC / BD-WEB-101 IP learning settings and L3OUT-ADC-BGP RHI objects
moquery -c fvBD -f 'fv.BD.name=="BD-WEB-101"'
moquery -c l3extOut -f 'l3ext.Out.name=="L3OUT-ADC-BGP"'
moquery -c vnsSvcRedirectPol -f 'vns.SvcRedirectPol.dn*"TEN-PRODUCTION"'`
      },
      {
        title: 'Verify F5 VIP /32 BGP RHI Advertisement & Rogue Endpoint Counters on Border Leaf (Simulated evidence)',
        label: 'Verify F5 VIP /32 BGP RHI Advertisement & Rogue Endpoint Counters on Border Leaf (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Check RHI /32 VIP route in VRF-PROD and verify zero rogue EP IP flaps on Node 115
show ip bgp 10.100.1.10/32 vrf TEN-PRODUCTION:VRF-PROD
show ip route 10.100.1.10 vrf TEN-PRODUCTION:VRF-PROD
show endpoint ip 10.100.1.10
show system internal epm counters | grep -i rogue`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip bgp 10.100.1.10/32` on `Node 115` confirms active `/32` VIP injection via `L3OUT-ADC-BGP`, `fvBD` shows `limitIpLearnToSubnet: yes`, and `show system internal epm counters` reports zero rogue-endpoint drops.',
    comparisonTable: {
      title: 'F5 BIG-IP Integration Topologies in Cisco ACI',
      headers: ['Integration Model', 'Preserves Client Src IP?', 'Keeps ACI Anycast GW?', 'PBR Required?', 'Key ACI / Operational Caveat'],
      rows: [
        ['One-Arm SNAT + BGP RHI', 'No (use XFF / PROXY header)', 'Yes (10.101.1.1 on leaves)', 'No', 'Simplest, fastest, zero PBR TCAM or routing tricks'],
        ['Two-Arm Inline (F5 as GW)', 'Yes (natively)', 'No (F5 owns server GW)', 'No', 'Disables leaf Anycast GW; east-west hairpins via F5'],
        ['One-Arm PBR Service Graph', 'Yes (natively)', 'Yes (10.101.1.1 on leaves)', 'Yes', 'Must handle return PBR contracts & VIP routing carefully'],
        ['Direct Server Return (DSR)', 'Yes (natively)', 'Yes (outbound via leaf GW)', 'No', 'Triggers IP moves/Rogue EP unless ipDpLearn disabled']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Clients connect to F5 VIP 10.100.1.10 without SNAT, SYN reaches EPG-WEB, but client TCP handshake times out',
        causes: [
          '`EPG-WEB` (`10.101.1.10`) has `10.101.1.1` (ACI Anycast Gateway) as its default gateway and sends `SYN-ACK` directly back to the client IP—bypassing F5 (`triangular routing`).',
          'One-Arm PBR reverse redirect rule (`EPG-WEB -> Client`) is missing or mis-scoped.'
        ],
        resolution: [
          'Verify whether SNAT AutoMap/Pool is intentionally disabled; if using One-Arm without PBR, enable SNAT + `X-Forwarded-For` on F5.',
          'If using One-Arm PBR without SNAT, run `show zoning-rule` on `Node 111` to confirm reverse `redir` rules send `EPG-WEB` replies back to F5.'
        ]
      },
      {
        symptom: 'Under DSR, VIP 10.100.1.10 intermittently drops connections and APIC raises Rogue Endpoint / IP Move faults',
        causes: [
          'ACI `ipDpLearn` (IP Data-Plane Learning) is enabled on `BD-WEB-101`, causing leaves to re-learn `10.100.1.10` on multiple backend server ports as outbound DSR packets leave `lo0`.',
          'Backend Linux/Windows servers are responding to ARP requests for their `lo0` VIP (`arp_ignore` not tuned).'
        ],
        resolution: [
          'Verify `arp_ignore=1` and `arp_announce=2` on backend Linux pool members so they never answer ARP for `10.100.1.10`.',
          'Disable IP Data-Plane Learning (`ipDpLearn: disabled`) on the DSR Bridge Domain—or migrate the Virtual Server to **One-Arm SNAT + BGP RHI**.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Verifying F5 BIG-IP One-Arm SNAT + BGP RHI vs One-Arm PBR Trade-Offs',
      objectives: [
        'Validate BGP RHI `/32` VIP advertisement (`10.100.1.10/32`) into `VRF-PROD` via `L3OUT-ADC-BGP`.',
        'Audit `BD-WEB-101` `limitIpLearnToSubnet` and `ipDpLearn` settings against DSR/PBR hazards.'
      ],
      steps: [
        'Query `L3OUT-ADC-BGP` and `BD-WEB-101` MOs on `APIC-ALPHA-01` to verify `limitIpLearnToSubnet: yes`.',
        'Run `show ip bgp 10.100.1.10/32 vrf TEN-PRODUCTION:VRF-PROD` on `Node 115` to confirm active VIP health injection.',
        'Compare contract requirements for One-Arm SNAT (direct `permit`) vs One-Arm PBR (`redir` return path).'
      ]
    },
    interviewQA: [
      {
        q: 'Why is One-Arm SNAT with BGP RHI the most widely adopted F5 BIG-IP pattern inside Cisco ACI?',
        a: 'B1-B2: One-Arm SNAT prevents asymmetric return routing without changing server default gateways away from ACI’s Distributed Anycast Gateway, while BGP RHI injects VIP `/32` reachability dynamically without Service Graph PBR complexity. Senior Detail: Keeping `10.101.1.1/24` on `Node 111..114` preserves wire-speed east-west routing (`CON-APP-TO-DB`) and eliminates F5 as an east-west bottleneck. Using `X-Forwarded-For` (HTTP) or `PROXY` protocol (TCP) gives backend apps client IP visibility without touching PBR TCAM or risking DSR IP-learning flaps. Follow-up: When do you actually need One-Arm PBR instead of SNAT? For legacy non-HTTP TCP/UDP apps that cannot read `X-Forwarded-For` and still require raw IP headers.',
        difficulty: 'Foundation'
      },
      {
        q: 'Explain why Direct Server Return (DSR) conflicts with Cisco ACI’s default Endpoint Learning behavior and how you resolve it.',
        a: 'B1-B2: In DSR, backend servers transmit return packets sourced from the shared VIP loopback (`10.100.1.10`), causing ACI’s IP Data-Plane Learning to see the same VIP IP rapidly moving across multiple server ports and triggering Rogue Endpoint quarantine. Senior Detail: By default, CloudScale leaves learn source IPs from data-plane packets (`ipDpLearn: enabled`), not just ARP. Even if servers suppress ARP (`arp_ignore=1`), outbound TCP packets from `lo0` (`10.100.1.10`) on `Node 111` and `Node 112` cause continuous `epm` IP move events (`F2761`/`F2762`). Resolving it requires disabling `ipDpLearn` on that Bridge Domain (relying strictly on ARP/control-plane learning) and enforcing `arp_ignore=1`/`arp_announce=2` on servers—or avoiding DSR altogether. Follow-up: Does disabling `ipDpLearn` affect silent hosts? Only if a host never ARPs; ARP-based learning remains active.',
        difficulty: 'Intermediate'
      },
      {
        q: 'If you deploy F5 BIG-IP in Two-Arm Inline mode (External BD + Internal BD), what happens to east-west ACI microsegmentation and Anycast Gateway performance?',
        a: 'B1-B2: Removing ACI’s Anycast Gateway and making F5 the default gateway for `BD-WEB-101` forces all inter-subnet server traffic to hairpin through the F5 appliance instead of routing at leaf line rate. Senior Detail: In EuroForge `TEN-PRODUCTION`, if `EPG-WEB` uses F5’s internal Self-IP (`10.101.1.254`) as its default gateway rather than ACI’s distributed `10.101.1.1`, every `EPG-WEB -> EPG-APP` or `CON-SHARED-DNS-AD` packet leaves the leaf, traverses F5, and returns to the fabric—turning the ADC into a single bandwidth/latency chokepoint and complicating ACI contract topology (`EPG-WEB` talks to F5’s interface rather than directly to `EPG-APP`). Follow-up: How can you get Two-Arm client-IP preservation without losing ACI east-west routing? Use host static routes on servers only for specific VIPs, or adopt One-Arm PBR.',
        difficulty: 'Senior'
      },
      {
        q: 'How should EuroForge integrate F5 BIG-IP across DC-ALPHA (Pod 1) and DC-BETA (Pod 2) so a failed pool in DC-ALPHA shifts VIP traffic cleanly without stale ACI endpoints?',
        a: 'B1-B2: Inject each Pod’s VIP `/32` via local BGP RHI (`L3OUT-ADC-BGP`) with distinct BGP MED/AS-prepend or DNS GSLB, rather than stretching an L2 active/active F5 cluster across Pods. Senior Detail: Using BGP RHI (`10.100.1.10/32`) over `L3OUT-ADC-BGP` in `Pod 1` (preferred `LocalPref`/MED) and `Pod 2` (backup) means F5 health monitors withdraw the `/32` prefix immediately if `EPG-WEB` pool members in `DC-ALPHA` die—and ACI Border Leaves re-converge routing across the Multi-Pod IPN in sub-seconds via MP-BGP. Attempting to stretch a single F5 VIP L2 MAC across Pods invites asymmetric SNAT/Self-IP hairpins across the IPN. Follow-up: What if F5 uses active/standby in Pod 1 and active/standby in Pod 2 for GSLB? Give each site a unique VIP (`10.100.1.10` vs `10.100.2.10`) under F5 DNS/GTM.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI and F5 BIG-IP Design White Paper', url: REFS.aciAdcDesignWp },
      { label: 'Cisco APIC Layer 4 to Layer 7 Services Deployment Guide, Release 6.0(x)', url: REFS.aciL4L7Config60 }
    ]
  });

  // =========================================================================
  // 9. aci5d3-svc-palo-alto-fortinet-aci-patterns
  // =========================================================================
  addTopic(cisco, CAT, SUB_SVC, {
    id: 'aci5d3-svc-palo-alto-fortinet-aci-patterns',
    title: 'Palo Alto (PAN-OS) & Fortinet (FortiOS) in ACI: Dynamic Connectors, SGT Boundaries & Caveats',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Architect dynamic metadata synchronization between Cisco APIC and third-party NGFWs—Palo Alto Panorama/PAN-OS Dynamic Address Groups (DAGs) and Fortinet FortiOS SDN Connectors—while preserving identity/SGT boundaries and accounting for version caveats.',
    tags: ['Palo Alto', 'PAN-OS', 'Fortinet', 'FortiOS', 'Dynamic Address Group', 'SDN Connector', 'SGT'],
    overview: 'When **Palo Alto (`PAN-OS`)** or **Fortinet (`FortiOS`)** serves as EuroForge’s `FW-ALPHA-HA` (via Two-VRF `L3Out` or Unmanaged PBR), static IP-based firewall rules break immediately as VMs spin up, autoscale, or change pools in `EPG-WEB` / `EPG-APP`. Instead of deprecated APIC Managed Device Packages, modern deployments pair **Unmanaged ACI Fabric Plumbing** with **read-only API metadata connectors**: Palo Alto **Panorama ACI Plugin / VM-Information Sources (`Dynamic Address Groups`)** and Fortinet **SDN Connector (`config system sdn-connector`)**, translating ACI `fvCEp` / `fvAEPg` inventory into live firewall policy objects.',
    keyConcepts: [
      { term: 'Palo Alto (`PAN-OS` / Panorama) ACI Plugin & Dynamic Address Groups (DAGs)', detail: 'Panorama (or standalone PAN-OS VM-Information Source) authenticates to `APIC-ALPHA-01` via a read-only account (`svc-ngfw-ro`), subscribes/polls `fvTenant`/`fvAp`/`fvAEPg`/`fvCEp`, and tags endpoint IPs with `Tenant.AP.EPG` metadata. Security rules reference **Dynamic Address Groups (`DAG-EPG-WEB`, `DAG-EPG-APP`)** matching those tags—updating PAN-OS dataplane IP-tag tables automatically without firewall commits.' },
      { term: 'Fortinet (`FortiOS` / FortiManager) Cisco ACI SDN Connector', detail: 'Under `config system sdn-connector` (`set type aci`), `FortiGate` or `FortiManager` queries APIC REST endpoints (`/api/class/fvCEp.json`, `/api/class/fvAEPg.json`) on a configurable interval (`update-interval`) and populates **Dynamic Firewall Addresses** filtered by Tenant, Application Profile, or EPG (`TEN-PRODUCTION|AP-ERP-3TIER|EPG-WEB`). `FortiGate` HA pairs synchronize dynamic address tables from Primary to Secondary or poll independently depending on `FortiOS` `7.x` configuration.' },
      { term: 'Campus SGT (`ISE`) vs ACI `pcTag` vs NGFW Identity (`User-ID` / `FSSO`)', detail: 'In EuroForge’s Campus-to-DC architecture, Catalyst 9200/9300/9500 switches enforce **Cisco TrustSec SGTs** from ISE, ACI enforces **`pcTag`/`sclass` contracts** inside the fabric, and `PAN-OS`/`FortiGate` enforces **App-ID, IPS, SSL Inspection, and User-ID / FSSO**. While APIC-ISE integration can map EPGs to SGTs for campus/DC policy alignment, remember that `PAN-OS`/`FortiOS` do **not** natively parse TrustSec CMD L2 SGT headers inline without dedicated integration—use **DAG / SDN Connector (IP-to-EPG)** plus **ISE pxGrid / User-ID** for user identity.' },
      { term: 'API Scale, TLS & Version Compatibility Caveats', detail: 'Check exact plugin compatibility matrices before upgrading APIC (`5.2(x)` -> `6.0(x)`), Panorama (`10.2`/`11.x`), or `FortiOS` (`7.0`/`7.2`/`7.4`). Key caveats: (1) TLS 1.2/1.3 cipher mismatches or self-signed APIC certs break connectors; (2) short polling intervals (`< 30s`) across large fabrics (`> 20,000` `fvCEp` entries) spike APIC `nginx` CPU—use tenant-filtered queries or WebSocket subscriptions where supported; (3) never grant `admin` RBAC to connector accounts—use `read-all` or tenant-scoped RBAC.' }
    ],
    architectureDetails: [
      {
        term: 'Control-Plane Metadata Sync + Data-Plane Unmanaged Inspection Flow',
        title: 'Control-Plane Metadata Sync + Data-Plane Unmanaged Inspection Flow',
        detail: 'EuroForge NGFW Dynamic Policy Synchronization:\n```\nCONTROL PLANE (Read-Only REST/TLS)           DATA PLANE (Two-VRF L3Out or Unmanaged PBR)\n[APIC-ALPHA-01] <--- HTTPS (svc-ngfw-ro) --- [Panorama / FortiManager / FW-ALPHA-HA]\n  | fvCEp (10.101.1.10 -> EPG-WEB)              | Populates DAG / Dynamic Address\n  v                                             v\n[ALPHA-BL-105/106] === 10.10.250.10 ===> [FW-ALPHA-HA (App-ID + IPS + DAG EPG-WEB -> EPG-APP)]\n```'
      },
      {
        term: 'APIC RBAC & REST Query Scoping for Connectors',
        title: 'APIC RBAC & REST Query Scoping for Connectors',
        detail: 'Create a dedicated local or RADIUS/TACACS-backed APIC user (`svc-ngfw-ro`) assigned to a custom read-only `aaaUserRole` scoped solely to `TEN-PRODUCTION` and `TEN-SHARED` security domains (rather than global `admin`). Monitor APIC REST request latency (`nginx` logs) if multiple Panorama/FortiGate HA pairs poll simultaneously.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Validate TLS certificate trust between Panorama/FortiGate and `APIC-ALPHA-01/02/03` (including VIP/OOB failover targets), verify `update-interval` balances convergence against APIC API load, and test connector recovery after an APIC cluster leader reboot. Operational Risk: If the SDN Connector fails or APIC API credentials expire, existing dynamic IP entries may age out (`stale` purge)—causing `FW-ALPHA-HA` security rules referencing `DAG-EPG-WEB` to match **zero IPs** and silently drop production traffic!'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Maintain deterministic static IP subnet groups (`10.101.1.0/24` for `BD-WEB-101`, `10.102.1.0/24` for `BD-APP-102`) in a shadowed fallback rule or staged object group inside Panorama/FortiManager during initial connector rollout. If API polling fails during a critical change window, swap the rule source/destination from the empty Dynamic Address Group back to the static BD subnet object and commit immediately.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect APIC fvCEp Metadata & Least-Privilege Connector RBAC Object (Simulated evidence)',
        label: 'Inspect APIC fvCEp Metadata & Least-Privilege Connector RBAC Object (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify read-only NGFW connector RBAC user and fvCEp IP-to-EPG payload polled by NGFWs
moquery -c aaaUser -f 'aaa.User.name=="svc-ngfw-ro"'
moquery -c fvCEp -f 'fv.CEp.dn*"EPG-WEB"'
moquery -c fvIp -f 'fv.Ip.dn*"EPG-WEB"'`
      },
      {
        title: 'Simulated PAN-OS / FortiOS ACI Connector Configuration Excerpts (Simulated evidence)',
        label: 'Simulated PAN-OS / FortiOS ACI Connector Configuration Excerpts (Simulated evidence)',
        platform: 'Palo Alto PAN-OS 10.2+ / Fortinet FortiOS 7.4 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! --- Palo Alto Panorama / PAN-OS VM-Info Source (ACI DAG sync) ---
set shared vm-info-source ACI-DC-ALPHA type cisco-apic host 10.250.0.11 username svc-ngfw-ro
set shared address-group DAG-EPG-WEB dynamic filter "'TEN-PRODUCTION.AP-ERP-3TIER.EPG-WEB'"

! --- Fortinet FortiOS Cisco ACI SDN Connector ---
config system sdn-connector
    edit "ACI-DC-ALPHA"
        set type aci
        set server "10.250.0.11"
        set server-port 443
        set username "svc-ngfw-ro"
        set update-interval 60
    next
end
config firewall address
    edit "ADDR-EPG-WEB"
        set type dynamic
        set sdn "ACI-DC-ALPHA"
        set filter "Tenant=TEN-PRODUCTION&Application=AP-ERP-3TIER&EPG=EPG-WEB"
    next
end`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `aaaUser` `svc-ngfw-ro` holds read-only tenant-scoped privileges; `fvCEp` / `fvIp` return active `EPG-WEB` endpoint IPs (`10.101.1.10`) consumed by Panorama DAG `DAG-EPG-WEB` and FortiOS dynamic address `ADDR-EPG-WEB`.',
    comparisonTable: {
      title: 'Third-Party NGFW Integration Patterns in Cisco ACI',
      headers: ['Capability', 'Palo Alto (PAN-OS + Panorama ACI Plugin)', 'Fortinet (FortiOS SDN Connector)', 'Cisco Secure Firewall (FTD)'],
      rows: [
        ['Dynamic Object Mechanism', 'Dynamic Address Groups (DAGs) via tags', 'Dynamic Firewall Addresses (sdn-connector)', 'FMC Cisco ACI Remediation / EPG sync'],
        ['Managed Device Package Status', 'Deprecated / avoided in modern PAN-OS', 'Deprecated / avoided in modern FortiOS', 'Unmanaged PBR strongly preferred in 6.0(x)'],
        ['Campus SGT / Identity Boundary', 'ISE pxGrid -> Panorama User-ID/Tags', 'ISE/FSSO -> FortiGate User/Device identity', 'Native ISE pxGrid / SGT integration via FMC'],
        ['Multi-APIC Failover Support', 'Cluster IP / VIP list in Panorama plugin', 'Primary/Secondary server entries (version-dependent)', 'APIC cluster list in FMC'],
        ['Key Version / Operational Caveat', 'Plugin version must match APIC 6.0(x) + PAN-OS', 'HA sync & update-interval API load tuning', 'FTD Cluster spanned mode vs A/S PBR sizing']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Dynamic Address Group DAG-EPG-WEB on PAN-OS (or ADDR-EPG-WEB on FortiGate) shows 0 resolved IP addresses after APIC upgrade to 6.0(x)',
        causes: [
          'APIC `6.0(x)` enforced stricter TLS 1.2/1.3 ciphers or rotated its web certificate, breaking the connector’s HTTPS session.',
          'The connector points to a single APIC IP (`10.250.0.11`) that rebooted during upgrade rather than cycling across `.11/.12/.13`.'
        ],
        resolution: [
          'Inspect Panorama ACI Plugin / FortiGate `diagnose debug application aci -1` (or `sdn-connector` logs) for TLS handshake or HTTP 401/403 errors.',
          'Update trusted CA/APIC certificate on the NGFW/Panorama, verify `svc-ngfw-ro` login via `curl`, and configure backup APIC node IPs (`.12`, `.13`).'
        ]
      },
      {
        symptom: 'Newly provisioned VM in EPG-WEB is blocked by FW-ALPHA-HA for 45-60 seconds before succeeding without any manual policy change',
        causes: [
          '`FortiOS` `update-interval 60` (or Panorama polling interval) creates a normal polling lag before the new `fvCEp` IP enters the dynamic address table.',
          'The VM has not yet sent an ARP/IP packet to ACI (`fvIp` unlearned), so APIC has not yet registered its IP in `fvCEp`.'
        ],
        resolution: [
          'Verify `fvIp` presence on APIC (`moquery -c fvIp`) and check connector `update-interval` (tune cautiously to `30s` or switch to WebSocket event-driven plugin if supported).',
          'Ensure provisioning automation triggers initial GARP/health ping immediately upon VM boot.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Engineering Dynamic EPG-to-NGFW Sync for Palo Alto DAGs and Fortinet SDN Connectors',
      objectives: [
        'Provision least-privilege APIC RBAC (`svc-ngfw-ro`) scoped to `TEN-PRODUCTION`.',
        'Verify `fvCEp` -> `DAG-EPG-WEB` / `ADDR-EPG-WEB` mapping and stale-object fallback protection.'
      ],
      steps: [
        'Inspect `aaaUser` `svc-ngfw-ro` and `fvCEp` / `fvIp` output on `APIC-ALPHA-01`.',
        'Review the simulated `PAN-OS` `vm-info-source` and `FortiOS` `sdn-connector` filters matching `TEN-PRODUCTION|AP-ERP-3TIER|EPG-WEB`.',
        'Validate that `BD-WEB-101` (`10.101.1.0/24`) fallback subnet objects exist on the firewall in case APIC API polling is interrupted.'
      ]
    },
    interviewQA: [
      {
        q: 'How do Palo Alto Dynamic Address Groups (DAGs) and Fortinet SDN Connectors eliminate static IP maintenance in ACI without using Managed Device Packages?',
        a: 'B1-B2: They use a read-only REST API integration to pull live IP-to-EPG mappings from APIC into dynamic firewall objects, keeping ACI responsible for networking and the firewall responsible for security policies. Senior Detail: When a VM spins up in `EPG-WEB`, `Node 111` learns its IP in `fvCEp`/`fvIp` and replicates it to `APIC-ALPHA-01`. Panorama’s ACI Plugin (or `FortiOS` `sdn-connector`) queries `svc-ngfw-ro` over HTTPS, tags `10.101.1.10` with `TEN-PRODUCTION.AP-ERP-3TIER.EPG-WEB`, and dynamically inserts it into `DAG-EPG-WEB` / `ADDR-EPG-WEB`—requiring zero firewall rule commits. Follow-up: What happens if `EPG-WEB` has 500 rapid autoscaling events? Event/WebSocket plugins converge faster than 60-second polling.',
        difficulty: 'Foundation'
      },
      {
        q: 'What is the silent outage risk if an SDN Connector or Panorama ACI Plugin loses connectivity to APIC-ALPHA-01?',
        a: 'B1-B2: If the dynamic object entry ages out or clears on connector timeout, firewall security rules referencing `DAG-EPG-WEB` evaluate against an empty address list and drop live production traffic. Senior Detail: Some connector implementations retain last-known IPs across transient API glitches, while a firewall reboot or timeout threshold purge clears the dynamic table until APIC reconnects. To defend against this, point connectors at all three APIC nodes (`.11/.12/.13` or VIP/DNS), monitor connector health via syslog/SNMP, and never deploy dynamic-only rules for mission-critical infrastructure without tested persistence behavior. Follow-up: Should `svc-ngfw-ro` have `admin` rights on APIC? Never—grant strictly read-only RBAC scoped to relevant tenants.',
        difficulty: 'Intermediate'
      },
      {
        q: 'In EuroForge’s Campus-to-DC design (Catalyst 9300/9500 + ISE -> ACI -> PAN-OS/FortiGate), how do Campus SGTs, ACI pcTags, and NGFW policies boundary-map cleanly?',
        a: 'B1-B2: Campus Catalyst switches enforce ISE SGTs up to the campus/WAN border, ACI enforces EPG `pcTag` contracts inside the DC fabric, and the NGFW enforces User-ID/FSSO + App-ID + DAG EPG context at the inspection boundary. Senior Detail: Third-party NGFWs (`PAN-OS`/`FortiOS`) connected via standard VLAN/L3Out ports do not strip/read Cisco inline CMD L2 SGT headers directly on ACI trunks. Instead, `PAN-OS` obtains user/campus identity via **ISE pxGrid / User-ID** while receiving DC workload identity via the **APIC DAG / SDN Connector**—bridging user-to-application context cleanly across all three domains without fragile inline SGT encapsulation dependencies. Follow-up: Can ACI itself consume ISE SGTs? Yes—via Cisco ACI-ISE Integration mapping SGTs to External EPGs/EPGs.',
        difficulty: 'Senior'
      },
      {
        q: 'Your security team wants Fortinet FortiGate HA to poll APIC every 5 seconds across a 15,000-endpoint fabric. Why do you push back and what architecture do you propose instead?',
        a: 'B1-B2: Aggressive 5-second REST polling of `fvCEp` across 15,000 endpoints from multiple firewalls saturates APIC `nginx`/DME API threads and risks degrading APIC GUI/automation responsiveness. Senior Detail: A single `fvCEp` full-tree query with 15,000 endpoints returns tens of megabytes of JSON every cycle; multiplying that by multiple HA firewalls and Panorama instances spikes APIC control-plane CPU. Instead: (1) use **FortiManager** or **Panorama** as a single centralized collector pushing tags to firewalls rather than every FW polling APIC directly, (2) filter queries strictly to inspected Tenants (`TEN-PRODUCTION`) rather than `uni` globally, and (3) use WebSocket subscriptions (Panorama ACI Plugin) or 30–60s intervals where polling is mandatory. Follow-up: What if a newly booted server needs sub-5-second firewall access? Place its static BD subnet (`BD-WEB-101`) in a baseline perimeter/boot rule or trigger an API webhook.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Palo Alto Networks VM-Series / Panorama & Cisco ACI Integration', url: REFS.panAciPlugin },
      { label: 'Fortinet FortiOS 7.4 Administration Guide — Cisco ACI SDN Connector', url: REFS.fortiSdnAci }
    ]
  });

  // =========================================================================
  // 10. aci5d3-svc-vmm-pbr-incident-troubleshooting
  // =========================================================================
  addTopic(cisco, CAT, SUB_SVC, {
    id: 'aci5d3-svc-vmm-pbr-incident-troubleshooting',
    title: 'VMM & Service Graph Troubleshooting: DVS Out-of-Sync, Missing VLAN, PBR Failover & Asymmetric Drops',
    level: 'Architect',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Execute systematic four-plane incident triage across VMM and PBR Service Graph outages in EuroForge DC-ALPHA: diagnosing DVS out-of-sync faults, missing leaf dynamic VLANs, PBR IPSLA fail-closed drops, and asymmetric NGFW sessions using moquery and leaf ELAM.',
    tags: ['Troubleshooting', 'VMM DVS', 'PBR Failover', 'ELAM', 'Faults', 'Asymmetric Drops'],
    overview: 'Incidents spanning **VMM (`VCENTER-ALPHA-01`)** and **Service Graph PBR (`FW-ALPHA-HA`)** span three separate operational teams—Network, Virtualization, and Security—making blame-shifting common unless engineers isolate the exact broken plane within minutes. A disciplined ACI architect separates every outage into four deterministic verification layers: **(1) APIC Control/Fault Plane (`faultInst`, `vmmCtrlrP`)**, **(2) Leaf Concrete VLAN & Endpoint Plane (`show vlan extended`, `show endpoint`)**, **(3) TCAM & PBR Redirect Plane (`show zoning-rule`, `show service redir`)**, and **(4) Silicon Packet Proof (`ELAM` / `ftriage`)**.',
    keyConcepts: [
      { term: 'Failure Pattern 1: VMM DVS Out-of-Sync (`F0126` / `F1230` / Manual vSphere Edits)', detail: 'Triggered by rotated vCenter TLS certs, expired `svc-apic-vmm` passwords, OOB firewall drops, or manual edits inside vCenter DVS portgroups. Symptoms: new EPGs fail to create portgroups or stale portgroups linger. Triage: verify `vmmCtrlrP` `operSt`, inspect `faultInst`, and trigger **Inventory Sync** (`Trigger Inventory Sync` on `vmmCtrlrP` in APIC) rather than manually editing vCenter DVS.' },
      { term: 'Failure Pattern 2: Missing Dynamic VLAN on Leaf (`F0467` / Broken `LLDP` / `On-Demand` Lag)', detail: 'VM powers on inside `TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP` (`vlan-1102`), yet `show vlan extended` on `Node 111` lacks `1102`. Root causes: `LLDP`/`CDP` disabled on ESXi `vmnic` or `IPG-VPC-ESX-LACP` while `resImedcy = Immediate/On-Demand`, `AEP-VMWARE-ESX` missing `VMM-DOM-VMWARE`, or `VP-VMM-DYN` (`1100-1199`) exhausted/overlapping `VP-PHYS-STATIC`.' },
      { term: 'Failure Pattern 3: PBR Redirect Health Failover / `epm` Timeout Blackhole', detail: 'When `show service redir health-group` flips `Down`—either due to a real `FW-ALPHA-HA` failure or because `FW-ALPHA-HA` started dropping ICMP/TCP IPSLA probes—ACI removes the `vnsRedirectDest` rewrite bucket and **fails closed**. Also watch silent standby/passive firewall MAC aging if `ipslaMonitoringPol` is disabled.' },
      { term: 'Failure Pattern 4: Asymmetric NGFW Drops & Leaf `ELAM` / `ftriage` Proof', detail: 'When `EPG-WEB -> EPG-APP` hits `FW-ALPHA-HA` forward, yet `EPG-APP -> EPG-WEB` bypasses PBR (missing `revFltPorts` / `Apply Both Directions`) or hits a different active firewall node (bad hash/SNAT), `FW-ALPHA-HA` drops `SYN-ACK`. Running **`ELAM` (`elam assistant` / `debug platform internal ns elam`)** or **`ftriage`** on `Node 111` proves in seconds whether ingress leaf TCAM applied `permit`, `drop`, or `redir` (with rewritten MAC `00:50:56:fa:01:10`).' }
    ],
    architectureDetails: [
      {
        term: '4-Layer VMM & PBR Incident Isolation Playbook',
        title: '4-Layer VMM & PBR Incident Isolation Playbook',
        detail: 'Deterministic Triage Funnel in EuroForge `DC-ALPHA`:\n```\n[Layer 1: APIC Control & Faults]  moquery -c faultInst | vmmCtrlrP | compEpPD\n         |\n[Layer 2: Leaf VLAN & Endpoint]   show vlan extended | show lldp neighbors | show endpoint\n         |\n[Layer 3: TCAM & PBR Health]      show zoning-rule | show service redir info / health-group\n         |\n[Layer 4: ASIC Silicon Proof]     ftriage / ELAM on ingress leaf -> proves permit vs redir vs drop!\n```'
      },
      {
        term: 'Distinguishing ACI PBR Drops From NGFW Security Drops',
        title: 'Distinguishing ACI PBR Drops From NGFW Security Drops',
        detail: 'Security teams often suspect ACI PBR dropped a packet, while network teams blame `FW-ALPHA-HA`. Resolve the dispute empirically in 60 seconds: verify `show service redir info` (`Up`) and run `ELAM` on `Node 111` matching `(src=10.101.1.10, dst=10.102.1.10, dport=8443)`. If `ELAM` output shows **outer VXLAN/egress toward `ALPHA-BL-105` with `DstMAC = 00:50:56:fa:01:10`**, ACI delivered the packet to `FW-ALPHA-HA`; check `FW-ALPHA-HA` packet-capture/session logs (`flow-basic` / `diag debug flow`) next!'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Always inspect `faultInst` and read-only `show` commands before mutating `vmmCtrlrP`, `fvRsDomAtt`, or `vnsSvcRedirectPol`. Remember that running `ELAM` on a live CloudScale leaf is read-only and non-intrusive, whereas triggering **DVS Recreate/Delete** or editing `pcMode` on `IPG-VPC-ESX-LACP` disrupts live VMs! Operational Risk: Force-clearing `vmmCtrlrP` or removing `vnsRedirectHealthGroup` blindly without checking `FW-ALPHA-HA` physical reachability can hide a genuine firewall outage or create silent blackholes.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture `configExportP` before remediating any VMM or Service Graph object. If an emergency bypass of a broken PBR Service Graph is approved by Security during a P1 outage, detach `vzRsSubjGraphAtt` from `CON-WEB-TO-APP` (preserving the graph template intact for later re-attachment) rather than deleting `vnsAbsGraph` or `vnsLDevVip`—allowing clean single-step restoration post-incident.'
      }
    ],
    cliConfigs: [
      {
        title: 'APIC Fault, VMM Controller & Dynamic Portgroup Inventory Triage (Simulated evidence)',
        label: 'APIC Fault, VMM Controller & Dynamic Portgroup Inventory Triage (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Triage VMM controller faults, missing target encaps, and hypervisor sync on APIC-ALPHA-01
moquery -c faultInst -f 'fault.Inst.code=="F0126"'
moquery -c faultInst -f 'fault.Inst.code=="F0467"'
moquery -c vmmCtrlrP -f 'vmm.CtrlrP.name=="VCENTER-ALPHA-01"'
moquery -c compEpPD -f 'comp.EpPD.epgPKey*"EPG-APP"'`
      },
      {
        title: 'Leaf PBR Health, Redir Zoning-Rule & CloudScale ELAM Capture Verification (Simulated evidence)',
        label: 'Leaf PBR Health, Redir Zoning-Rule & CloudScale ELAM Capture Verification (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify PBR health, TCAM redir rule, and CloudScale ELAM trigger on ALPHA-LEAF-101 (Node 111)
show service redir info
show service redir health-group
show zoning-rule scope 2818049 | grep -E "redir|10938|10939"
vsh_lc -c "debug platform internal tah elam asic 0"
! Inside ELAM: trigger init ingress in-select 3 out-select 0 -> set outer ipv4 src_ip 10.101.1.10 dst_ip 10.102.1.10 -> start -> report`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `faultInst` isolates `F0126`/`F0467` (zero active faults when healthy); on `Node 111`, `show service redir health-group` confirms `10.10.250.10` `Up`, `show zoning-rule` displays `redir` in both directions, and CloudScale `tah elam` report proves ingress `DstMAC` rewrite to `00:50:56:fa:01:10` toward `ALPHA-BL-105`.',
    comparisonTable: {
      title: 'VMM & Service Graph Incident Signature Matrix',
      headers: ['Incident Pattern', 'Primary Fault / CLI Signature', 'Fastest Empirical Proof', 'Immediate Recovery Action'],
      rows: [
        ['VMM Controller / TLS Outage', 'F0126 / F1230; vmmCtrlrP operSt: offline', 'curl -kI https://10.250.10.20 from all APICs', 'Restore TCP/443 / creds / TLS cert; Inventory Sync'],
        ['Missing Dynamic Leaf VLAN', 'F0467; VLAN absent in show vlan extended', 'show lldp neighbors vs compHv on Node 111', 'Enable LLDP Tx/Rx or switch resImedcy to Pre-Provision'],
        ['PBR IPSLA Health Failover Drop', 'show service redir health-group -> Down', 'Verify 10.10.250.1 -> 10.10.250.10 ICMP/TCP', 'Fix FW HA / allow IPSLA probes from BD-FW-SVC'],
        ['Asymmetric NGFW Drop', 'FW logs tcp-non-syn; reverse rule is permit', 'show zoning-rule both dirs + Leaf ELAM', 'Enable Apply Both Directions + revFltPorts / fix hash']
      ]
    },
    troubleshooting: [
      {
        symptom: 'All traffic on CON-WEB-TO-APP drops simultaneously after a routine firewall policy push on FW-ALPHA-HA',
        causes: [
          'The updated firewall security policy inadvertently blocked ICMP/TCP IPSLA probes from `10.10.250.1` to `10.10.250.10`, causing ACI PBR health-tracking to mark `FW-ALPHA-HA` `Down` (fail-closed).',
          'Alternatively, `FW-ALPHA-HA` dropped `TCP/8443` internally while ACI PBR delivered packets normally.'
        ],
        resolution: [
          'Run `show service redir health-group` on `Node 115` (`ALPHA-BL-105`) first: if `Down`, re-permit IPSLA probes on `FW-ALPHA-HA`.',
          'If `show service redir health-group` is `Up`, run `ELAM` on `Node 111` to prove ACI rewrites `DstMAC` to `00:50:56:fa:01:10` and escalate to `FW-ALPHA-HA` session/policy logs.'
        ]
      },
      {
        symptom: 'A vSphere admin reports a portgroup is missing or shows old VLAN IDs in VCENTER-ALPHA-01 after EPG edits',
        causes: [
          '`vmmCtrlrP` lost sync (`F0126`) or manual vCenter portgroup edits collided with APIC desired state.',
          'The EPG (`EPG-APP`) `fvRsDomAtt` was accidentally removed or bound to the wrong `vmmDomP`.'
        ],
        resolution: [
          'Verify `fvRsDomAtt` under `EPG-APP` and check `vmmCtrlrP` `operSt` via `moquery`.',
          'Run **Trigger Inventory Sync** on `VCENTER-ALPHA-01` inside APIC (`VMM-DOM-VMWARE` -> `Controllers`) to reconcile DVS portgroup state non-disruptively.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: End-to-End Incident Triage for VMM DVS Sync, Missing Dynamic VLAN & PBR Asymmetric Drops',
      objectives: [
        'Execute the 4-layer triage funnel (`faultInst` -> `show vlan extended`/`lldp` -> `show service redir` -> `ELAM`).',
        'Prove empirically whether a packet drop happens inside ACI PBR TCAM or inside `FW-ALPHA-HA`.'
      ],
      steps: [
        'Run `moquery -c faultInst` filtering `F0126` and `F0467` on `APIC-ALPHA-01` to rule out VMM controller or VLAN pool faults.',
        'Run `show vlan extended`, `show lldp neighbors`, and `show service redir health-group` on `Node 111` and `Node 115`.',
        'Simulate a CloudScale `tah elam` capture on `Node 111` for `10.101.1.10 -> 10.102.1.10:8443` and verify `DstMAC` rewrite `00:50:56:fa:01:10` plus reverse `APP -> WEB` `redir` symmetry.'
      ]
    },
    interviewQA: [
      {
        q: 'Walk through your first 5 commands when an application team reports that newly vMotioned VMs in EPG-APP lost connectivity across Node 113.',
        a: 'B1-B2: Check APIC faults (`F0467`/`F0126`), verify the dynamic VLAN is programmed on `Node 113`, verify ESXi LLDP adjacency on `Node 113`, check endpoint learning (`show endpoint`), and verify `zoning-rule` TCAM programming. Senior Detail: Specifically on `Node 113`: (1) `show vlan extended | grep EPG-APP` to see if `vlan-1102` resolved (`On-Demand`/`Immediate` vs missing); (2) `show lldp neighbors` to confirm ESXi `vmnic` is seen on `Node 113`; (3) `show endpoint mac <vm-mac>` to verify `Notify Switches` RARP arrived; (4) `show zoning-rule scope <vrf-vnid>` to ensure `Deployment Immediacy` pushed contract rules; and (5) on APIC `moquery -c faultInst` for `F0467` or `compEpPD` errors. Follow-up: What if `vlan-1102` is missing and `show lldp neighbors` shows nothing? Either ESXi LLDP Tx is off, or an intermediate switch stripped LLDP—switch `fvRsDomAtt` to `Pre-Provision` for immediate recovery.',
        difficulty: 'Foundation'
      },
      {
        q: 'How do you prove in under 2 minutes whether a broken TCP/8443 flow is being dropped by ACI PBR or by FW-ALPHA-HA itself?',
        a: 'B1-B2: Check `show service redir health-group` and `show zoning-rule`, then run `ELAM` (or `ftriage`) on the ingress leaf to see whether ACI rewrote the packet’s destination MAC to `00:50:56:fa:01:10` and forwarded it toward `ALPHA-BL-105`. Senior Detail: If `show service redir health-group` shows `10.10.250.10` `Up`, `show zoning-rule` shows `redir` in **both** directions, and CloudScale `tah elam` on `Node 111` captures the ingress packet exiting toward `Node 115`’s TEP with `DstMAC = 00:50:56:fa:01:10`, ACI’s forwarding plane is proven 100% healthy—proving the drop or asymmetry lies inside `FW-ALPHA-HA` (or return path). Conversely, if `ELAM` reports `SECURITY_GROUP_DENY` (`drop`) or `health-group` is `Down`, the fault is in ACI contract/IPSLA config. Follow-up: Does `ELAM` impact production forwarding on `Node 111`? No, it is a hardware-assisted single-packet diagnostic capture.',
        difficulty: 'Intermediate'
      },
      {
        q: 'An engineer manually edited a portgroup VLAN ID inside VCENTER-ALPHA-01 during an outage, and now APIC VMM reports out-of-sync. How do you recover safely?',
        a: 'B1-B2: Never fight APIC with manual vCenter edits; restore vCenter/APIC synchronization using APIC’s **Trigger Inventory Sync** (after confirming the intended `fvRsDomAtt` / `VP-VMM-DYN` state) and migrate any misplaced VMs back to the APIC-managed portgroup. Senior Detail: APIC is the source of truth for `VMM-DOM-VMWARE` DVS portgroups. Manual edits in vSphere create configuration drift between `compEpPD` on APIC and vCenter’s DVS database. Triggering `Inventory Sync` on `vmmCtrlrP` (`VCENTER-ALPHA-01`) forces APIC to audit the DVS, re-push `TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP` (`vlan-1102`), and clear stale `F1230` sync faults—without recreating the entire DVS. Follow-up: What if the DVS itself was accidentally deleted in vCenter? Re-push from APIC (`Inventory Sync` / `vmmCtrlrP` re-register) and re-attach ESXi host `vmnic` uplinks from your exported DVS backup.',
        difficulty: 'Senior'
      },
      {
        q: 'During a P1 incident, `FW-ALPHA-HA` experiences partial interface degradation causing intermittent IPSLA probe timeouts and flapping PBR traffic across DC-ALPHA. What immediate remediation and long-term hardening do you recommend?',
        a: 'B1-B2: Immediately isolate/drain the degraded firewall member (or fail over `FW-ALPHA-HA` to the healthy standby unit) and tune IPSLA intervals/thresholds so transient CPU spikes don’t flap PBR buckets; if firewall recovery fails and business risk permits, temporarily bypass PBR via `vzRsSubjGraphAtt`. Senior Detail: First, inspect `show service redir health-group` history and `FW-ALPHA-HA` HA status (`FW-01` vs `FW-02`)—force an orderly HA failover to the healthy unit so `10.10.250.10` stabilizes. Long-term hardening: (1) tune `ipslaMonitoringPol` timers (`detectMult` e.g. `3 x 5s = 15s` rather than hyper-aggressive `1s` intervals that flap under NGFW control-plane load), (2) dedicate separate data-plane subinterfaces/LACP links from mgmt so IPSLA isn’t starved, and (3) document a pre-approved Security Change Runbook specifying when `vzRsSubjGraphAtt` bypass is authorized vs strict fail-closed hold. Follow-up: Why avoid hyper-aggressive sub-second IPSLA on NGFWs? Many firewalls rate-limit ICMP control-plane responses during IPS/logging bursts, triggering false PBR failovers!',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Troubleshooting Guide, Release 6.0(x)', url: REFS.aciTshoot60 },
      { label: 'Cisco ACI Policy-Based Redirect Service Graph Design White Paper', url: REFS.aciPbrWp }
    ]
  });
})();
