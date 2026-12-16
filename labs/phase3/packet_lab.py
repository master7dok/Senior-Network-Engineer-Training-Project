"""Synthetic DNS/TCP traces. No live packet capture or transmission."""
import argparse
from ipaddress import IPv4Address
from pathlib import Path
from struct import pack, unpack_from


CASES = ("healthy", "nxdomain", "silence", "reset", "delayed")
CLIENT, DNS, WEB = [IPv4Address(ip).packed for ip in
                    ("192.0.2.10", "192.0.2.53", "192.0.2.80")]
QUESTION = b"\x03erp\x07example\x00\x00\x01\x00\x01"
ANSWER = pack("!HHHIH4s", 0xc00c, 1, 1, 60, 4, WEB)
HEADER = pack("<IHHIIII", 0xa1b2c3d4, 2, 4, 0, 0, 65535, 1)


def checksum(data):
    if len(data) % 2:
        data += b"\0"
    value = sum(unpack_from(f"!{len(data) // 2}H", data))
    while value >> 16:
        value = (value & 65535) + (value >> 16)
    return value ^ 65535


def pseudo(src, dst, proto, length):
    return src + dst + pack("!BBH", 0, proto, length)


def ethernet(src, dst, proto, body, ident):
    def mac(ip):
        return b"\x02\x00" + ip
    header = pack("!BBHHHBBH4s4s", 0x45, 0, 20 + len(body), ident,
                  0x4000, 64, proto, 0, src, dst)
    header = header[:10] + pack("!H", checksum(header)) + header[12:]
    l2 = mac(dst) + mac(src) + pack("!HHH", 0x8100, 120, 0x0800)
    return (l2 + header + body).ljust(60, b"\0")


def generate(case):
    if case not in CASES:
        raise ValueError("unknown scenario")
    trace = bytearray(HEADER)
    ident = 0

    def emit(ms, src, dst, proto, segment):
        nonlocal ident
        ident += 1
        frame = ethernet(src, dst, proto, segment, ident)
        trace.extend(pack("<IIII", 1767225600 + ms // 1000,
                          (ms % 1000) * 1000, len(frame), len(frame)))
        trace.extend(frame)

    for reply in (False, True):
        src, dst, sport, dport = (DNS, CLIENT, 53, 54000) if reply else (CLIENT, DNS, 54000, 53)
        positive = reply and case != "nxdomain"
        flags = (0x8180 if positive else 0x8183) if reply else 0x0100
        dns = pack("!6H", 123, flags, 1, int(positive), 0, 0) + QUESTION
        if positive:
            dns += ANSWER
        length = len(dns) + 8
        udp = pack("!4H", sport, dport, length, 0) + dns
        check = checksum(pseudo(src, dst, 17, length) + udp) or 65535
        emit(8 if reply else 0, src, dst, 17, udp[:6] + pack("!H", check) + dns)
    if case == "nxdomain":
        return bytes(trace)

    def tcp(ms, flags, seq, ack, reverse=False):
        src, dst, sport, dport = (WEB, CLIENT, 443, 51000) if reverse else (CLIENT, WEB, 51000, 443)
        body = pack("!HHIIBBHHH", sport, dport, seq, ack, 0x50, flags, 0 if flags & 4 else 8192, 0, 0)
        check = checksum(pseudo(src, dst, 6, len(body)) + body)
        emit(ms, src, dst, 6, body[:16] + pack("!H", check) + body[18:])

    tcp(15, 2, 1000, 0)
    if case in ("silence", "delayed"):
        tcp(1015, 2, 1000, 0)
    if case == "silence":
        tcp(3015, 2, 1000, 0)
    elif case == "reset":
        tcp(18, 0x14, 0, 1001, True)
    else:
        at = 1021 if case == "delayed" else 21
        tcp(at, 0x12, 4000, 1001, True)
        tcp(at + 1, 0x10, 1001, 4001)
    return bytes(trace)


def inspect(data):
    """Validate this exercise's specific frame shape, not arbitrary PCAPs."""
    if data[:24] != HEADER:
        raise ValueError("expected little-endian Ethernet PCAP 2.4")
    offset, rows = 24, []
    while offset < len(data):
        if len(data) - offset < 16:
            raise ValueError("truncated record header")
        sec, usec, size, wire = unpack_from("<IIII", data, offset)
        offset += 16
        frame = data[offset:offset + size]
        offset += size
        if len(frame) != size or size != wire or size < 60 or usec >= 1000000:
            raise ValueError("invalid or truncated record")
        if frame[12:19] != bytes.fromhex("81000078080045"):
            raise ValueError("expected VLAN 120 and IPv4 without options")
        ip = frame[18:]
        length = unpack_from("!H", ip, 2)[0]
        if not 40 <= length <= len(ip) or checksum(ip[:20]):
            raise ValueError("invalid IPv4 packet")
        src, dst, proto, body = ip[12:16], ip[16:20], ip[9], ip[20:length]
        if checksum(pseudo(src, dst, proto, len(body)) + body):
            raise ValueError("bad transport checksum")
        if proto == 17:
            reply = src == DNS and dst == CLIENT
            flags = unpack_from("!H", body, 10)[0]
            if not reply and (src, dst) != (CLIENT, DNS):
                raise ValueError("unexpected DNS pair")
            event = {(False, 0x100): "QUERY", (True, 0x8180): "ANSWER",
                     (True, 0x8183): "NXDOMAIN"}.get((reply, flags))
            ports = (53, 54000) if reply else (54000, 53)
            if (unpack_from("!3H", body) != (*ports, len(body))
                    or unpack_from("!4H", body, 12) != (1, int(event == "ANSWER"), 0, 0)
                    or body[8:10] != b"\x00{" or body[20:] != QUESTION + (ANSWER if event == "ANSWER" else b"")):
                raise ValueError("unexpected DNS payload")
        elif proto == 6:
            sport, dport, seq, ack = unpack_from("!HHII", body)
            event = {(2, 1000, 0): "SYN", (18, 4000, 1001): "SYN-ACK",
                     (20, 0, 1001): "RST-ACK", (16, 1001, 4001): "ACK"}.get((body[13], seq, ack))
            pair = (WEB, CLIENT, 443, 51000) if event in ("SYN-ACK", "RST-ACK") else (CLIENT, WEB, 51000, 443)
            if (src, dst, sport, dport) != pair:
                raise ValueError("unexpected TCP direction")
        else:
            raise ValueError("unexpected transport")
        if not event:
            raise ValueError("unexpected event")
        time = sec * 1000000 + usec
        if rows and time <= rows[-1][0]:
            raise ValueError("non-increasing timestamp")
        rows.append((time, event))
    events = tuple(event for _, event in rows)
    outcomes = {
        ("QUERY", "NXDOMAIN"): "DNS name error",
        ("QUERY", "ANSWER", "SYN", "RST-ACK"): "TCP reset observed",
        ("QUERY", "ANSWER", "SYN", "SYN", "SYN"): "No reply in capture",
        ("QUERY", "ANSWER", "SYN", "SYN-ACK", "ACK"): "Handshake complete",
        ("QUERY", "ANSWER", "SYN", "SYN", "SYN-ACK", "ACK"): "Handshake complete after retry",
    }
    if events not in outcomes:
        raise ValueError("unexpected or incomplete exercise sequence")
    return [(round((time - rows[0][0]) / 1000, 3), event) for time, event in rows], outcomes[events]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--make", choices=(*CASES, "all"))
    group.add_argument("--inspect", type=Path)
    parser.add_argument("--out", type=Path, default=Path("captures"))
    args = parser.parse_args()
    try:
        if args.make:
            args.out.mkdir(exist_ok=True, parents=True)
            for case in CASES if args.make == "all" else (args.make,):
                path = args.out / (case + ".pcap")
                with path.open("xb") as file:
                    file.write(generate(case))
                print(path)
        else:
            with args.inspect.open("rb") as file:
                data = file.read(65537)
            if len(data) > 65536:
                raise ValueError("only small exercise files are supported")
            rows, result = inspect(data)
            for number, (ms, event) in enumerate(rows, 1):
                print(f"{number:2}  {ms:8.3f} ms  {event}")
            print(result)
    except (OSError, ValueError) as error:
        parser.error(str(error))


if __name__ == "__main__":
    main()
