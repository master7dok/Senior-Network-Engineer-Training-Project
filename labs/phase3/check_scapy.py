"""Optional independent verification of bundled PCAPs, without importing packet_lab."""
from io import BytesIO
from pathlib import Path
import sys
from zipfile import ZipFile

from scapy.layers.l2 import Ether, Dot1Q
from scapy.layers.inet import IP, TCP, UDP
from scapy.layers.dns import DNS
from scapy.utils import rdpcap


ROOT = Path(__file__).resolve().parent
TIMELINES = {
    "healthy": [(15, "S"), (21, "SA"), (22, "A")],
    "delayed": [(15, "S"), (1015, "S"), (1021, "SA"), (1022, "A")],
    "silence": [(15, "S"), (1015, "S"), (3015, "S")],
    "reset": [(15, "S"), (18, "RA")],
    "nxdomain": [],
}
CLIENT, RESOLVER, SERVER = "192.0.2.10", "192.0.2.53", "192.0.2.80"


def verify(case, raw):
    packets = rdpcap(BytesIO(raw))
    expected = TIMELINES[case]
    assert len(packets) == len(expected) + 2, case
    for index, frame in enumerate(packets):
        context = f"{case} frame {index + 1}"
        assert Ether in frame and frame[Dot1Q].vlan == 120, context
        ip = frame[IP]
        assert ip.version == 4 and ip.len == (40 if index >= 2 else 28 + len(bytes(frame[DNS]))), context
        assert frame.src == "02:00:c0:00:02:%02x" % int(ip.src.split(".")[-1]), context
        assert frame.dst == "02:00:c0:00:02:%02x" % int(ip.dst.split(".")[-1]), context
        transport = UDP if index < 2 else TCP
        # Clear both checksums and force a fresh Scapy serialization, including the pseudo-header.
        rebuilt = frame.copy()
        del rebuilt[IP].chksum
        del rebuilt[transport].chksum
        decoded = Ether(bytes(rebuilt))
        assert ip.chksum == decoded[IP].chksum, context
        assert frame[transport].chksum == decoded[transport].chksum, context
        elapsed_ms = (frame.time - packets[0].time) * 1000
        if index < 2:
            dns = frame[DNS]
            assert elapsed_ms == (0, 8)[index], context
            assert dns.id == 123 and dns.qr == index and dns.qdcount == 1, context
            assert dns.qd[0].qname == b"erp.example." and dns.qd[0].qtype == 1, context
            assert dns.qd[0].qclass == 1 and dns.tc == 0, context
            assert (ip.src, ip.dst, frame[UDP].sport, frame[UDP].dport) == (
                (CLIENT, RESOLVER, 54000, 53) if index == 0 else (RESOLVER, CLIENT, 53, 54000)
            ), context
            assert frame[UDP].len == ip.len - 20, context
            if index == 1 and case != "nxdomain":
                assert dns.rcode == 0 and dns.ancount == 1, context
                assert dns.an[0].rrname == b"erp.example." and dns.an[0].rdata == SERVER, context
                assert dns.an[0].ttl == 60 and dns.an[0].type == 1, context
            else:
                assert dns.ancount == 0 and dns.rcode == (3 if index else 0), context
        else:
            ms, flags = expected[index - 2]
            tcp = frame[TCP]
            assert elapsed_ms == ms and str(tcp.flags) == flags, context
            assert (ip.src, ip.dst, tcp.sport, tcp.dport) == (
                (CLIENT, SERVER, 51000, 443) if flags in ("S", "A") else (SERVER, CLIENT, 443, 51000)
            ), context
            assert (tcp.seq, tcp.ack) == {
                "S": (1000, 0), "SA": (4000, 1001), "A": (1001, 4001), "RA": (0, 1001)
            }[flags], context
    return len(packets)


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O so validation assertions remain active")
    if len(sys.argv) > 2:
        raise SystemExit("Usage: check_scapy.py [packet-lab.zip]")
    total = 0
    for case in TIMELINES:
        path = f"examples/{case}.pcap"
        if len(sys.argv) == 2:
            with ZipFile(sys.argv[1]) as archive:
                raw = archive.read(path)
        else:
            raw = (ROOT / path).read_bytes()
        count = verify(case, raw)
        total += count
        print(f"PASS {case}: {count} frames")
    print(f"Scapy verified {total} frames")
