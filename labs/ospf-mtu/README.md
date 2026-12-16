# OSPFv2 • Neighbors exchange hellos but cannot synchronize

**Container laboratory · 45 minutes · live execution pending**

Diagnose a branch adjacency that stalls during database exchange. Rebuild the link with mismatched MTUs, distinguish a working connected route from a learned loopback, and restore service without disabling MTU checks.

## What has been tested

Python 3.15.3 on Windows passed the static input check and six offline unit tests. Tests check the topology contract, expected FRR startup lines, modeled state classification and safeguards around the simulated interface change. Containerlab was absent and the Docker Linux engine was unreachable. The image pull, Containerlab schema processing, FRR CLI output, kernel interface behavior, packet exchange and convergence **have not been run**. All outputs below are predictions. The tests do not certify a working deployment.

## Requirements and isolation

- Fresh disposable Linux VM, for example on Proxmox. Suggested allocation 2 vCPUs, 2 GB RAM, 4 GB free disk. Use a disconnected VM network after caching the image. Keep console access independent.
- Linux Docker Engine on the default local Unix socket, Containerlab **0.81.1** and Python 3.11+ standard library. The native FRR kind uses the top-level daemons field in this Containerlab version. The topology pins the plain **quay.io/frrouting/frr:10.7.1** release tag. The plain image does not require the SSH-enabled variant. Record the resolved image digest for repeatability.
- No paid appliance license or image is bundled. Obtain Docker Engine, Containerlab and FRR under their upstream licenses. Optional packet observation uses Linux nsenter and tcpdump on this VM.
- Deployment requires administrative privileges on the disposable VM. Docker access is privileged. Do not use shared Docker hosts, remote contexts, production devices or physical uplinks. The lab has one data link, no host interface bindings and no published ports. Containerlab still manages its own management network.

## Addressing and initial state

```text
  10.255.0.1/32                                            10.255.0.2/32
  lo passive                                                   lo passive
       r1 eth1 192.0.2.1/30 ===== area 0 ===== 192.0.2.2/30 eth1 r2
                 MTU 1500                       MTU 1500 → 1400 → 1500
```

| Router | Docker container | Router ID | Expected learned prefix |
|---|---|---|---|
| r1 | clab-academy-mtu-r1 | 10.255.0.1 | 10.255.0.2/32 |
| r2 | clab-academy-mtu-r2 | 10.255.0.2 | 10.255.0.1/32 |

Read r1.conf and r2.conf before deployment. Both use a point-to-point OSPF network type, area 0 and a passive loopback. Management eth0 never participates in OSPF. The JSON syntax of mtu.clab.yml is also valid YAML. The static check compares this specific exercise with its intended configuration. Use a separate working copy for extensions.

## 1. Prepare and verify

Extract the archive into a new directory. Run the following in that directory. The first two commands need no Docker privileges.

```sh
python3 -I lab.py check
python3 -B test_lab.py -v
containerlab version
sudo docker --host unix:///var/run/docker.sock version
sudo docker --host unix:///var/run/docker.sock ps -a --filter name=clab-academy-mtu
sudo docker --host unix:///var/run/docker.sock pull quay.io/frrouting/frr:10.7.1
sudo docker --host unix:///var/run/docker.sock image inspect quay.io/frrouting/frr:10.7.1 --format '{{.RepoDigests}}'
```

Stop if any matching containers or prior lab directory exist. Resolve the ownership conflict by using a fresh VM. Use only a local default Docker context. After caching the image, disconnect external VM networking. Keep the topology and both startup files together.

```sh
sudo containerlab deploy -t mtu.clab.yml
sudo containerlab inspect -t mtu.clab.yml
sudo python3 -I lab.py healthy
sudo docker exec clab-academy-mtu-r1 ping -I 10.255.0.1 -c 3 10.255.0.2
sudo docker exec clab-academy-mtu-r2 ping -I 10.255.0.2 -c 3 10.255.0.1
```

Allow time for FRR startup. If necessary use `sudo python3 -I lab.py show` and retry after both interfaces acquire their addresses. The helper uses immutable container IDs after checking exact names, exercise labels, image and transit addresses. It never accepts a target name or arbitrary command from the operator.

Expected baseline on r1 is peer 10.255.0.2 in Full state and an OSPF route to 10.255.0.2/32 via 192.0.2.2. Confirm reciprocal evidence and all three replies in each direction. If the image lacks ping, use a host-side network namespace probe as described below.

## 2. Inject one failure

Optional observation in another terminal on the same isolated VM, after checking the r1 identity. The filter observes only OSPF on the training data interface. Stop with Ctrl+C.

```sh
pid=$(sudo docker inspect -f '{{.State.Pid}}' clab-academy-mtu-r1)
sudo nsenter --net="/proc/$pid/ns/net" tcpdump -ni eth1 -vv 'ip proto 89'
```

For a host-side ping substitute `ping -I 10.255.0.1 -c 3 10.255.0.2` for tcpdump and its arguments. Retrieve r2's PID independently for the reverse test.

```sh
sudo python3 -I lab.py inject
sudo python3 -I lab.py broken
sudo docker exec clab-academy-mtu-r1 ping -c 3 192.0.2.2
sudo docker exec clab-academy-mtu-r1 vtysh -c 'show ip route 10.255.0.2/32'
```

Injection briefly cycles **only r2 eth1** and requests MTU 1400. Cycling forces adjacency negotiation instead of relying on an existing synchronized session. Small transit pings should still succeed. Expect repeated ExStart or Exchange, lost remote loopback routes and a 1500 versus 1400 mismatch. Record both routers' interface outputs and DBD packets. A peer can transition through other states while converging. The checker requires two matching observations about three seconds apart and times out after 25 attempts. Missing neighbors or continued Full state are not counted as a pass.

**Why it fails.** During database exchange a neighbor can advertise an interface MTU larger than the receiving interface accepts. RFC 2328 §10.6 specifies rejection of such a Database Description packet. A small Hello can still fit. Check the advertised DD MTU before blaming authentication, area or timers. An empty neighbor table merits checking link state, addressing and Hello reception first. A route remaining via another protocol does not demonstrate OSPF recovery.

## 3. Recover and prove service

Run repair even if the broken-state test fails. If the link cannot be repaired, use the scoped cleanup below.

```sh
sudo python3 -I lab.py repair
sudo python3 -I lab.py healthy
sudo docker exec clab-academy-mtu-r1 ping -I 10.255.0.1 -c 3 10.255.0.2
sudo docker exec clab-academy-mtu-r2 ping -I 10.255.0.2 -c 3 10.255.0.1
```

Confirm MTU 1500 at both endpoints, Full twice, both OSPF /32s and bidirectional reachability. Compare failure and recovery timestamps. Explain why ignoring DBD MTU checks would leave a data-plane risk. With iputils available, validate `ping -M do -s 1472 -c 3 192.0.2.2` from r1 after repair. The 1472-byte payload plus 8 ICMP and 20 IPv4 bytes totals 1500 without IP options.

**Evidence to retain.** Submit one row per phase with both MTUs, peer states, remote route source and ping result. Include the exact command and timestamp that first contradicted your original hypothesis. A static pass alone earns no live troubleshooting credit.

## Cleanup

Verify the two named training containers belong to this exercise. From the same fresh directory destroy only this lab. The cleanup option also removes its generated state, so save any desired evidence elsewhere first.

```sh
sudo containerlab inspect -t mtu.clab.yml
sudo containerlab destroy -t mtu.clab.yml --cleanup
sudo docker ps -a --filter name=clab-academy-mtu
```

Expect no matching containers. No Docker-wide cleanup, host MTU change or image removal is necessary.

## Primary references

Review the [FRR 10.7.1 release](https://github.com/FRRouting/frr/releases/tag/frr-10.7.1), [OSPFv2 configuration guide](https://docs.frrouting.org/en/stable-10.7/ospfd.html), [Containerlab FRR kind](https://containerlab.dev/manual/kinds/frr/), [0.81 migration notes](https://containerlab.dev/rn/0.81/), [veth topology definition](https://containerlab.dev/manual/topo-def-file/) and [RFC 2328 §10.6](https://www.rfc-editor.org/rfc/rfc2328.html#section-10.6).
