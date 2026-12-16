# Incident lab · DNS works, but can the client connect?

**Executable Python laboratory with simulated network evidence** · Senior · 45–60 minutes

Produce five real binary PCAP files and diagnose where an ERP connection stops. Every byte and timestamp is synthetic. The scripts use no sockets, live capture, credentials, administrative permissions or vendor images. Completing this exercise demonstrates offline analysis and fixture generation. It does not certify live firewall operation, TLS inspection or root cause on a real link.

## Requirements and status

The core exercise requires Python 3.11+ with its standard library, one CPU, 128 MB available memory and 1 MB scratch disk. Python 3.15.3 on Windows passed all five automated tests, generated the bundled examples and read them back. Scapy 2.6.1 independently decoded all 22 frames in the five PCAPs and verified the expected protocol fields, checksums and timelines. Wireshark and TShark were unavailable, so their display and filter behavior remain unverified. No paid license is required. Install optional tools separately under their own licenses. No third-party binaries are bundled.

## Topology and initial configuration

```text
                  logical observation point
                  on tagged VLAN 120
                           |
client .10  ---------------+-------- DNS .53  UDP/53
                           |
                           +-------- ERP .80  TCP/443
```

| Synthetic node | Address | Function |
| --- | --- | --- |
| Client | 192.0.2.10/24 | DNS source port 54000, TCP source port 51000 |
| Resolver | 192.0.2.53/24 | Answers A query for erp.example, transaction ID 123 |
| Web endpoint | 192.0.2.80/24 | Accepts TCP in the baseline |

These are logical endpoints on one Ethernet segment with neighbor addresses already known. Do not configure your own network. The code writes classic little-endian Ethernet PCAP 2.4 with microsecond timestamps, an 802.1Q tag, IPv4, valid checksums and no FCS. It deliberately stops at connection establishment. Transport port 443 alone does not demonstrate TLS success.

## Build and inject faults

Extract the ZIP, open a terminal in the folder containing this file and use the local Python executable. Substitute python3 or python for python3.15 if needed.

```sh
python3.15 -B test_packet_lab.py -v
python3.15 -I packet_lab.py --make healthy --out run1
python3.15 -I packet_lab.py --make silence --out run1
python3.15 -I packet_lab.py --make reset --out run1
python3.15 -I packet_lab.py --make nxdomain --out run1
python3.15 -I packet_lab.py --make delayed --out run1
```

Each command injects a different response pattern into an independent capture. To regenerate all five at once use `python3.15 -I packet_lab.py --make all --out run2`. Existing files are never overwritten. The bundled examples directory lets you start without generating anything.

## Investigation

1. Open healthy.pcap in Wireshark. Set time display to seconds since beginning of capture. Filter with `vlan.id == 120 && (dns || tcp.port == 443)`. Match the DNS response to its query and correlate the A record with the TCP destination. Record time from query to answer and from first SYN to final ACK.
2. Compare nxdomain.pcap with the baseline. Use `dns.flags.rcode == 3`. Explain why an absent connection attempt here supplies no evidence about the TCP listener.
3. Use `tcp.flags.syn == 1 && tcp.flags.ack == 0` on silence.pcap and delayed.pcap. Compare sequence numbers, source ports and intervals. Calculate elapsed time both from the first SYN and from the latest SYN. Never identify which retry caused a reply from sequence numbers alone.
4. On reset.pcap apply `tcp.flags.reset == 1`. Record the apparent sender, flags and acknowledgment number. Disable relative sequence numbers or inspect raw fields to compare the original sequence 1000 with acknowledgment 1001. Identify an additional capture location that could distinguish a listener refusal from a middlebox-generated reset.
5. Before running the checker, write a three-sentence incident report for each case. Include one observed fact, two plausible explanations and one next measurement. In the baseline specify which application phases are still untested.

## Optional independent verification with Scapy

The included check_scapy.py reads the captures using Scapy without importing the generator or its parser. It validates VLAN 120, Ethernet endpoints, IPv4 lengths, DNS question and answer values, timestamps, TCP flags and raw sequence numbers. It recomputes IPv4 and transport checksums through Scapy serialization. No live capture driver is needed. A warning about an unavailable libpcap provider is expected on some systems.

From the extracted folder, use an existing Scapy 2.6.1 environment or run the second command with uv to download the dependency into a temporary environment. Choose only one command. The uv alternative needs network access and extra temporary disk space. The regular exercise remains offline.

```sh
python3.15 -B check_scapy.py
uv run --isolated --no-cache --python python3.15 --with scapy==2.6.1 python -B check_scapy.py
```

To check the original archive directly, append the path to packet-lab.zip after the script name. Expect five PASS lines and “Scapy verified 22 frames”. Do not disable assertions with Python optimization flags.

## Verification

```sh
python3.15 -I packet_lab.py --inspect run1/delayed.pcap
python3.15 -I packet_lab.py --inspect run1/silence.pcap
tshark -r run1/delayed.pcap -Y "tcp.port == 443" -T fields -e frame.number -e frame.time_relative -e tcp.seq_raw -e tcp.ack_raw
```

The last command requires TShark. The standard-library reader accepts only these lab packet shapes and complete sequences, up to 64 KiB. It checks record boundaries, IPv4 and transport checksums and the expected tuples. It does not infer a production cause or parse arbitrary customer traces.

| Fixture | Frames | Expected result and interpretation |
| --- | ---: | --- |
| healthy | 5 | DNS at 8 ms. SYN at 15, SYN-ACK at 21 and ACK at 22 ms. TCP setup took 7 ms. |
| nxdomain | 2 | DNS name error at 8 ms. Check zone selection and record existence before transport policy. |
| silence | 5 | SYNs at 15, 1015 and 3015 ms. No reply in this window. Compare another observation point for missing return traffic, loss or filtering. |
| reset | 4 | RST-ACK at 18 ms. Check listener state and the origin of the reset. |
| delayed | 6 | Second SYN at 1015 ms. SYN-ACK at 1021, ACK at 1022 ms. Setup took 1007 ms from the first SYN, 7 ms from the retry. |

**Pass criteria** · Generate and inspect five files, reconcile the frame counts, distinguish name resolution, unanswered requests and explicit refusal, and explain why the successful retry does not prove a specific fault. As an extension, change the delayed reply time in a separate copy of the script, predict the new timeline and update the test expectation only after measuring the difference.

**Cleanup** · Close the viewer, remove only your run1 and run2 directories and discard any disposable script copies. The generator leaves network state untouched. Tests use an automatically removed temporary folder.

Review the [Wireshark TCP fields](https://www.wireshark.org/docs/dfref/t/tcp.html), [Wireshark DNS fields](https://www.wireshark.org/docs/dfref/d/dns.html) and [RFC 9293](https://www.rfc-editor.org/rfc/rfc9293.html) for interpretation.
