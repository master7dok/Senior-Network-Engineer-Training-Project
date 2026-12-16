"""Verify generated libpcap files: magic bytes, packet counts, and protocol signatures."""

from __future__ import annotations

import struct
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
EXPECTED_MAGIC = b"\xd4\xc3\xb2\xa1"  # little-endian 0xa1b2c3d4


def read_pcap_frames(path: Path) -> list[bytes]:
    data = path.read_bytes()
    if len(data) < 24:
        raise AssertionError(f"{path.name} is shorter than 24-byte global header")
    if data[:4] != EXPECTED_MAGIC:
        raise AssertionError(f"{path.name} invalid magic bytes: {data[:4]!r}")

    offset = 24
    frames: list[bytes] = []
    while offset < len(data):
        if offset + 16 > len(data):
            raise AssertionError(f"{path.name} truncated packet record header at {offset}")
        _ts_sec, _ts_usec, incl_len, orig_len = struct.unpack("<IIII", data[offset : offset + 16])
        offset += 16
        if incl_len != orig_len or offset + incl_len > len(data):
            raise AssertionError(f"{path.name} truncated or mismatched packet payload at {offset}")
        frames.append(data[offset : offset + incl_len])
        offset += incl_len
    return frames


class PcapVerificationTests(unittest.TestCase):
    def test_ipsec_pmtud_blackhole_pcap(self) -> None:
        frames = read_pcap_frames(LAB_DIR / "ipsec_pmtud_blackhole.pcap")
        self.assertEqual(len(frames), 6)
        # Packet 1 is IPv4 proto 50 (ESP), Packet 3 is IPv4 proto 1 (ICMP Type 3 Code 4)
        self.assertEqual(frames[0][12:14], b"\x08\x00")
        self.assertEqual(frames[0][23], 50)
        self.assertEqual(frames[2][23], 1)
        self.assertEqual(frames[2][34:36], b"\x03\x04")

    def test_lacp_mismatch_pcap(self) -> None:
        frames = read_pcap_frames(LAB_DIR / "lacp_mismatch.pcap")
        self.assertEqual(len(frames), 4)
        for frame in frames:
            self.assertEqual(frame[12:14], b"\x88\x09")  # Slow Protocols
            self.assertEqual(frame[14:16], b"\x01\x01")  # LACP v1

    def test_bgp_notification_cease_pcap(self) -> None:
        frames = read_pcap_frames(LAB_DIR / "bgp_notification_cease.pcap")
        self.assertEqual(len(frames), 6)
        # Last packet contains BGP NOTIFICATION (marker 16*0xff, type=3, error=6 Cease, subcode=1)
        last = frames[-1]
        marker_idx = last.find(b"\xff" * 16)
        self.assertNotEqual(marker_idx, -1)
        msg_type = last[marker_idx + 18]
        error_code, subcode = last[marker_idx + 19], last[marker_idx + 20]
        self.assertEqual(msg_type, 3)
        self.assertEqual((error_code, subcode), (6, 1))


if __name__ == "__main__":
    unittest.main()
