# Packet Capture Analysis & Synthetic PCAP Generator Lab

**Packet forensics laboratory · 30 minutes · Pure Python PCAP generation & verification passed**

Generate and analyze three realistic failure-mode packet captures using only Python's standard library (`struct` + `ipaddress`), with zero external dependencies (`scapy` or `libpcap` not required).

## Execution Status

- **PCAP Generation (`generate_pcaps.py`)**: Executed and verified on Python 3.15.3.
- **PCAP Structural & Protocol Tests (`test_pcaps.py`)**: Verified passing on Python 3.15.3 (checks libpcap magic bytes `0xa1b2c3d4`, packet counts, and protocol headers).

## Resource & Licensing Requirements

- **Software**: Python `3.11+` standard library only. Optional analysis with Wireshark or `tshark`.
- **License**: Pure Python educational lab; no paid appliance license required.

## Generated Captures

| File | Packets | Scenario | Suggested Wireshark Filter |
|---|---|---|---|
| [ipsec_pmtud_blackhole.pcap](file:///f:/Learning_Network_Engineer/labs/pcaps/ipsec_pmtud_blackhole.pcap) | 6 | ESP (`proto 50`) + `DF=1` TCP 1460B segments + ICMP Type 3 Code 4 (MTU 1400) + TCP retransmissions | `esp \|\| icmp.type == 3 \|\| tcp.analysis.retransmission` |
| [lacp_mismatch.pcap](file:///f:/Learning_Network_Engineer/labs/pcaps/lacp_mismatch.pcap) | 4 | LACP (`0x8809`) Actor key `1` (Active) vs Peer key `2` (Passive) mismatch preventing bundle aggregation | `lacp` |
| [bgp_notification_cease.pcap](file:///f:/Learning_Network_Engineer/labs/pcaps/bgp_notification_cease.pcap) | 6 | TCP 3-way handshake (`179`), BGP `OPEN`, `KEEPALIVE`, and `NOTIFICATION` (Error `6` Cease, Subcode `1` Max-Prefix) | `bgp \|\| tcp.port == 179` |

## Usage & Verification

Regenerate all three `.pcap` files and run the verification suite:
```sh
python3 generate_pcaps.py
python3 test_pcaps.py -v
```

Optional CLI inspection with `tshark`:
```sh
tshark -r ipsec_pmtud_blackhole.pcap
tshark -r lacp_mismatch.pcap -V
tshark -r bgp_notification_cease.pcap -Y bgp
```
