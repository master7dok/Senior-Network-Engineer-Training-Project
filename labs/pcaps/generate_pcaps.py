"""Pure Python struct-based libpcap generator (zero external dependencies)."""

from __future__ import annotations

import ipaddress
import struct
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent

PCAP_MAGIC_LE = 0xA1B2C3D4
PCAP_GLOBAL_HDR = struct.pack("<IHHIIII", PCAP_MAGIC_LE, 2, 4, 0, 0, 65535, 1)


def _ipv4_checksum(header: bytes) -> int:
    if len(header) % 2:
        header += b"\x00"
    total = sum(struct.unpack(f"!{len(header) // 2}H", header))
    while total >> 16:
        total = (total & 0xFFFF) + (total >> 16)
    return (~total) & 0xFFFF


def build_eth(src_mac: bytes, dst_mac: bytes, ethertype: int, payload: bytes) -> bytes:
    return struct.pack("!6s6sH", dst_mac, src_mac, ethertype) + payload


def build_ipv4(
    src_ip: str,
    dst_ip: str,
    proto: int,
    payload: bytes,
    *,
    ident: int = 1,
    flags_frag: int = 0x4000,  # DF=1 by default
    ttl: int = 64,
) -> bytes:
    total_len = 20 + len(payload)
    src_b = ipaddress.IPv4Address(src_ip).packed
    dst_b = ipaddress.IPv4Address(dst_ip).packed
    hdr_no_csum = struct.pack(
        "!BBHHHBBH4s4s",
        0x45,
        0,
        total_len,
        ident,
        flags_frag,
        ttl,
        proto,
        0,
        src_b,
        dst_b,
    )
    csum = _ipv4_checksum(hdr_no_csum)
    hdr = struct.pack(
        "!BBHHHBBH4s4s",
        0x45,
        0,
        total_len,
        ident,
        flags_frag,
        ttl,
        proto,
        csum,
        src_b,
        dst_b,
    )
    return hdr + payload


def build_tcp(
    src_port: int,
    dst_port: int,
    seq: int,
    ack: int,
    flags: int,
    payload: bytes = b"",
) -> bytes:
    return struct.pack("!HHIIHHHH", src_port, dst_port, seq, ack, (5 << 12) | flags, 65535, 0, 0) + payload


def build_icmp_frag_needed(next_hop_mtu: int, orig_ip_hdr: bytes) -> bytes:
    hdr_no_csum = struct.pack("!BBHHH", 3, 4, 0, 0, next_hop_mtu) + orig_ip_hdr[:28]
    csum = _ipv4_checksum(hdr_no_csum)
    return struct.pack("!BBHHH", 3, 4, csum, 0, next_hop_mtu) + orig_ip_hdr[:28]


def write_pcap(path: Path, packets: list[tuple[int, int, bytes]]) -> None:
    with path.open("wb") as fh:
        fh.write(PCAP_GLOBAL_HDR)
        for ts_sec, ts_usec, frame in packets:
            rec_hdr = struct.pack("<IIII", ts_sec, ts_usec, len(frame), len(frame))
            fh.write(rec_hdr)
            fh.write(frame)


def generate_ipsec_pmtud_blackhole(out_path: Path) -> int:
    mac_a = b"\x02\x00\x00\x00\x00\x01"
    mac_b = b"\x02\x00\x00\x00\x00\x02"
    base_ts = 1765910000

    # Large ESP packet (proto 50) with DF=1 exceeding tunnel MTU
    esp_payload = struct.pack("!II", 0x12345678, 1) + (b"\xaa" * 1452)
    esp_pkt = build_ipv4("192.0.2.1", "198.51.100.1", 50, esp_payload, ident=101, flags_frag=0x4000)

    # TCP 1460-byte data segment with DF=1 that triggers PMTUD blackhole
    tcp_big = build_tcp(54321, 443, 1000, 1, 0x18, b"\xbb" * 1460)
    ip_big = build_ipv4("10.10.1.10", "10.20.2.20", 6, tcp_big, ident=102, flags_frag=0x4000)

    # ICMP Type 3 Code 4 (Fragmentation Needed, MTU 1400) dropped upstream
    icmp_fn = build_icmp_frag_needed(1400, ip_big)
    ip_icmp = build_ipv4("203.0.113.1", "10.10.1.10", 1, icmp_fn, ident=201, flags_frag=0x0000)

    packets = [
        (base_ts, 1000, build_eth(mac_a, mac_b, 0x0800, esp_pkt)),
        (base_ts, 20000, build_eth(mac_a, mac_b, 0x0800, ip_big)),
        (base_ts, 25000, build_eth(mac_b, mac_a, 0x0800, ip_icmp)),
        (base_ts + 1, 20000, build_eth(mac_a, mac_b, 0x0800, ip_big)),  # retransmission 1
        (base_ts + 3, 20000, build_eth(mac_a, mac_b, 0x0800, ip_big)),  # retransmission 2
        (base_ts + 7, 20000, build_eth(mac_a, mac_b, 0x0800, ip_big)),  # retransmission 3
    ]
    write_pcap(out_path, packets)
    return len(packets)


def _build_lacpdu(sys_mac: bytes, key: int, port: int, state: int) -> bytes:
    # Minimal LACPDU (EtherType 0x8809, Subtype 0x01, Version 0x01)
    actor_tlv = struct.pack("!BBH6sHHHBB3s", 1, 20, 32768, sys_mac, key, 128, port, state, 0, b"\x00" * 3)
    partner_tlv = struct.pack("!BBH6sHHHBB3s", 2, 20, 32768, b"\x00" * 6, 0, 0, 0, 0, 0, b"\x00" * 3)
    collector_tlv = struct.pack("!BBH12s", 3, 16, 32768, b"\x00" * 12)
    terminator = b"\x00" * 52
    return struct.pack("!BB", 1, 1) + actor_tlv + partner_tlv + collector_tlv + terminator


def generate_lacp_mismatch(out_path: Path) -> int:
    mac_sw1 = b"\x02\x00\x00\x00\x01\x01"
    mac_sw2 = b"\x02\x00\x00\x00\x02\x02"
    lacp_mcast = b"\x01\x80\xc2\x00\x00\x02"
    base_ts = 1765910100

    # sw1 sends Active LACPDU with key=1; sw2 sends Passive LACPDU with mismatched key=2
    pdu_sw1 = _build_lacpdu(mac_sw1, key=1, port=1, state=0x45)
    pdu_sw2 = _build_lacpdu(mac_sw2, key=2, port=1, state=0x04)

    packets = [
        (base_ts, 0, build_eth(mac_sw1, lacp_mcast, 0x8809, pdu_sw1)),
        (base_ts, 500000, build_eth(mac_sw2, lacp_mcast, 0x8809, pdu_sw2)),
        (base_ts + 1, 0, build_eth(mac_sw1, lacp_mcast, 0x8809, pdu_sw1)),
        (base_ts + 1, 500000, build_eth(mac_sw2, lacp_mcast, 0x8809, pdu_sw2)),
    ]
    write_pcap(out_path, packets)
    return len(packets)


def _bgp_header(msg_type: int, body: bytes) -> bytes:
    marker = b"\xff" * 16
    return marker + struct.pack("!HB", 19 + len(body), msg_type) + body


def generate_bgp_notification_cease(out_path: Path) -> int:
    mac_r1 = b"\x02\x00\x00\x00\x11\x01"
    mac_r2 = b"\x02\x00\x00\x00\x11\x02"
    base_ts = 1765910200

    syn = build_tcp(49152, 179, 1000, 0, 0x02)
    syn_ack = build_tcp(179, 49152, 2000, 1001, 0x12)
    ack = build_tcp(49152, 179, 1001, 2001, 0x10)

    bgp_open = _bgp_header(1, struct.pack("!BHH4sB", 4, 65001, 180, ipaddress.IPv4Address("10.255.1.1").packed, 0))
    bgp_keepalive = _bgp_header(4, b"")
    # NOTIFICATION: Error Code 6 (Cease), Subcode 1 (Maximum Number of Prefixes Reached)
    bgp_notif_cease = _bgp_header(3, struct.pack("!BB", 6, 1))

    packets = [
        (base_ts, 1000, build_eth(mac_r1, mac_r2, 0x0800, build_ipv4("172.16.12.1", "172.16.12.2", 6, syn))),
        (base_ts, 2000, build_eth(mac_r2, mac_r1, 0x0800, build_ipv4("172.16.12.2", "172.16.12.1", 6, syn_ack))),
        (base_ts, 3000, build_eth(mac_r1, mac_r2, 0x0800, build_ipv4("172.16.12.1", "172.16.12.2", 6, ack))),
        (
            base_ts,
            4000,
            build_eth(
                mac_r1,
                mac_r2,
                0x0800,
                build_ipv4("172.16.12.1", "172.16.12.2", 6, build_tcp(49152, 179, 1001, 2001, 0x18, bgp_open)),
            ),
        ),
        (
            base_ts,
            5000,
            build_eth(
                mac_r2,
                mac_r1,
                0x0800,
                build_ipv4("172.16.12.2", "172.16.12.1", 6, build_tcp(179, 49152, 2001, 1001 + len(bgp_open), 0x18, bgp_keepalive)),
            ),
        ),
        (
            base_ts + 1,
            6000,
            build_eth(
                mac_r2,
                mac_r1,
                0x0800,
                build_ipv4(
                    "172.16.12.2",
                    "172.16.12.1",
                    6,
                    build_tcp(179, 49152, 2001 + len(bgp_keepalive), 1001 + len(bgp_open), 0x18, bgp_notif_cease),
                ),
            ),
        ),
    ]
    write_pcap(out_path, packets)
    return len(packets)


def main() -> int:
    counts = {
        "ipsec_pmtud_blackhole.pcap": generate_ipsec_pmtud_blackhole(LAB_DIR / "ipsec_pmtud_blackhole.pcap"),
        "lacp_mismatch.pcap": generate_lacp_mismatch(LAB_DIR / "lacp_mismatch.pcap"),
        "bgp_notification_cease.pcap": generate_bgp_notification_cease(LAB_DIR / "bgp_notification_cease.pcap"),
    }
    for name, count in counts.items():
        print(f"Generated {name}: {count} packets")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
