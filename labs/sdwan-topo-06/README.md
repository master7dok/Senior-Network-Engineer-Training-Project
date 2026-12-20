# sdwan-topo-06 — Hub and spoke control policy

**DOCUMENTATION ONLY · REQUIRES VERIFICATION**
For implementation in a sandbox — **EMULATOR REQUIRED · VENDOR IMAGE REQUIRED · LICENSE REQUIRED**. No live execution, bundled images or measured results.

## Objective

Prove symmetric service traversal. Produce a timed before/fault/recovery table for both directions and explain one competing diagnosis.

## Inventory and wiring

```text
                               Manager / Validator / Controller
                                        | 192.0.2.208/28
                      isolated control gateway .209
                            /                     \
                MPLS router                       Internet router
BR6-A   Gi1 192.0.2.6/30 via 192.0.2.5      Gi2 198.51.100.6/30 via 198.51.100.5
BR6-B   Gi1 192.0.2.10/30 via 192.0.2.9      Gi2 198.51.100.10/30 via 198.51.100.9
HUB1   Gi1 192.0.2.14/30 via 192.0.2.13      Gi2 198.51.100.14/30 via 198.51.100.13
HUB2   Gi1 192.0.2.18/30 via 192.0.2.17      Gi2 198.51.100.18/30 via 198.51.100.17
                | Gi3 trunks to separate service switches
                +-- tagged VLANs to isolated test hosts
```

Each active WAN row is a point-to-point link from the edge to a dedicated provider port named after that edge. Use VPN 0, Gi1 color mpls and Gi2 biz-internet. Route only the connected provider subnets and control network inside each provider. Connect the two providers to the control gateway on 172.31.1.0/30 and 172.31.2.0/30 respectively (provider .1, gateway .2). Install reverse routes on the gateway for the edge WAN subnets. Keep management on an isolated emulator console.

| Edge | Site | System IP | Service interfaces |
|---|---|---|---|
| BR6-A | 601 | 10.10.6.1 | Gi3.10 10.10.49.1/24 |
| BR6-B | 602 | 10.10.6.2 | Gi3.10 10.10.50.1/24 |
| HUB1 | 603 | 10.10.6.3 | Gi3.10 10.10.51.1/24 |
| HUB2 | 604 | 10.10.6.4 | Gi3.10 10.10.52.1/24 |

Gi3 suffix equals VLAN and service VPN (10 corporate, 20 voice, 30 OT, 99 guest where listed). Use one host .10 per subnet with the listed gateway unless overridden below. The scenario instructions extend this base diagram. See [topology metadata](topology.json) for the addressing inventory and additional wiring in workflow.

## Prerequisites and risk

Obtain authorized C8000V images in controller mode, compatible Manager .210, Validator .211 and Controller .212 VMs, valid lab entitlements, lab certificates and local time service on .213. Use isolated virtual switches, provider routers and packet capture hosts. Add the auxiliary nodes described below. Verify feature support, interface names, control ports, command syntax, image entitlement and per-node CPU, RAM and disk against the selected release before allocation. Resource sizing remains unverified. No production uplink, credentials or traffic. Faults can isolate sites, expose traffic or invalidate sessions. Stop on any unexpected route export.

## Build and baseline

1. Save a coordinated powered-off snapshot S0 of all clean lab nodes and export the original wiring and impairment settings. Confirm console access.
2. Build the underlay and test each source interface to the control gateway. Enroll the edges with unique identities and the same lab organization, deferring the device under test in onboarding exercises.
3. Establish OMP and advertise only listed service LANs to the corresponding VPN. Confirm return reachability. Apply these scenario-specific changes before recording baseline S1.

Advertise the 10.10.48.0/22 service aggregate from both hubs with discard protection. Use outbound Controller policy to withhold remote spoke specifics and spoke TLOCs from spokes. Preserve specifics at hubs and permit transit.

## Controlled failures

Remove one hub advertisement. Then withdraw both aggregates.

Record UTC time, affected prefixes, peer state, path and packet counts before and after each change. Save captures at the source and destination and compare against an unaffected flow. Repeat the checks below on both ends.

```text
show sdwan omp routes
show sdwan omp tlocs
```

## Expected evidence and reference solution

One hub must sustain both directions. With neither aggregate the remote LAN should be unreachable. Investigate direct specifics or unintended defaults if probes succeed.

## Reset

Stop generators. Disconnect fault injectors and restore the saved wiring and impairment settings. Revert all nodes together to S1, synchronize clocks and repeat the baseline probes. If state differs, isolate all ports and restore S0 including management policy and trust state. Confirm no test prefixes or temporary peers remain before teardown.

## Interview

- Why does hiding a TLOC alone fail to create a transit route?
- Which capture would falsify your diagnosis, and which observation would trigger rollback?
