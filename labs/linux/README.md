# Two-endpoint Linux practice

Use an isolated, disposable Linux 6.x VM with independent console access, Bash, util-linux, iproute2 and iputils. The kernel must support network namespaces, veth, netem, VXLAN and VLAN as required by the chosen exercise. These are standard Linux components. No commercial image or physical switch is required.

Review link.sh before running. Run as root only inside the VM. Each invocation creates a new network namespace for A and another for B. A single virtual cable joins their eth1 ports. Neither namespace is connected to external networks. The shell still shares the guest filesystem. Do not run on a production host.

| Mode | A | B | Task |
| --- | --- | --- | --- |
| All | 192.0.2.1/30 | 192.0.2.2/30 | Confirm two-way reachability before the experiment |
| overlay | 198.51.100.1/30 | 198.51.100.2/30 | Compare the 1450-byte VXLAN boundary |
| vlan | 198.51.100.1/30 | 198.51.100.2/30 | Check tagged counters on VLAN 210 |

Download the script with LF endings. From its directory run one experiment at a time.

```bash
bash -n link.sh
sudo bash link.sh measure
sudo bash link.sh overlay
sudo bash link.sh vlan
```

1. In measure mode predict the baseline, one-way impairment and two-way impairment. Expect roughly 30 and 60 ms added to RTT. Compare Linux scheduling variation against the difference. Inspect queue statistics.
2. In overlay mode 1422 bytes of Echo data plus 28 bytes of IPv4 and ICMP fit the overlay. An additional byte should cause a local size error. A failed ping by itself is insufficient evidence. Read the actual reason. In a separate copy change only B to VNI 5011. Predict which probe fails first and verify that the transport probes still succeed.
3. In vlan mode change only B to VLAN 211 in a separate copy. Confirm that a healthy untagged parent does not establish a working tagged segment. Compare against the original working mode.

All outcomes are predictions. The launcher stops on a failed prerequisite or unexpected command failure. Exit closes the lab namespaces after stopping the peer process. A hard interruption can leave the peer sleep process for up to 30 minutes. Discard the VM snapshot if necessary. No permanent network setup is required.

References include the [VXLAN driver](https://docs.kernel.org/networking/vxlan.html), [ip link](https://man7.org/linux/man-pages/man8/ip-link.8.html) and [netem](https://man7.org/linux/man-pages/man8/tc-netem.8.html) manuals.
