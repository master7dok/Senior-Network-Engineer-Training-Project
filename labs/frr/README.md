# Two autonomous systems on an isolated link

Use two disposable Linux VMs on Proxmox, EVE-NG or GNS3 with FRRouting 10.2 (open source). Use an isolated bridge with no uplink. Each VM needs an independent console. Keep management on a separate interface. The exercises do not require outside connectivity. These files are lab starting configurations, untested on FRR.

| Node | AS | eth1 | lo | Allowed inbound |
| --- | --- | --- | --- | --- |
| r1 | 65001 | 10.0.12.1/30 | 10.255.0.1/32 | 10.255.0.2/32 |
| r2 | 65002 | 10.0.12.2/30 | 10.255.0.2/32 | 10.255.0.1/32 |

1. Snapshot both VMs and confirm the interface mapping. Use the distribution daemon settings to enable zebra and bgpd. Enable IPv4 forwarding in the guests for transit extensions. Bring up the isolated link.
2. On each fresh lab guest review its matching r1.conf or r2.conf. Adapt eth1 if needed. Install it as the integrated FRR startup configuration with the distribution's normal ownership and permissions. Restart only the disposable lab service.
3. In vtysh check `show interface brief`, `show bgp ipv4 unicast summary` and `show ip route bgp`. Expect one peer and exactly one remote loopback. From r1 Linux run `ping -I 10.255.0.1 -c 3 10.255.0.2`. Test the reciprocal direction. A successful ping to the transit peer alone does not pass.
4. Save the baseline. In r1 vtysh configuration mode enter `router bgp 65001`, then `address-family ipv4 unicast`, then `no neighbor 10.0.12.2 prefix-list FROM2 in`. Watch for missing policy and loss of the remote prefix. Restore the exact positive statement from r1.conf. Validate routes on both nodes and fresh traffic.
5. For aggregate, community and iBGP extensions restore the known baseline between experiments. Record actual neighbor states, prefixes and longest outage. Return to the snapshots and detach lab interfaces after testing.

See [FRR BGP policy](https://docs.frrouting.org/en/stable-10.2/bgp.html).
