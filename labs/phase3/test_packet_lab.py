import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

import packet_lab as lab


class PacketLabTests(unittest.TestCase):
    def test_scenarios(self):
        examples = {
            "healthy": (5, 22, "Handshake complete"),
            "reset": (4, 18, "TCP reset observed"),
            "silence": (5, 3015, "No reply in capture"),
            "nxdomain": (2, 8, "DNS name error"),
            "delayed": (6, 1022, "Handshake complete after retry"),
        }
        for case, (count, final_ms, expected) in examples.items():
            with self.subTest(case=case):
                rows, outcome = lab.inspect(lab.generate(case))
                self.assertEqual((len(rows), rows[-1][0], outcome), (count, final_ms, expected))

    def test_reference_checksum(self):
        self.assertEqual(lab.checksum(bytes.fromhex("0001 f203 f4f5 f6f7")), 0x220d)

    def test_truncation(self):
        capture = lab.generate("healthy")
        for n in range(len(capture)):
            with self.assertRaises(ValueError):
                lab.inspect(capture[:n])

    def test_corruption(self):
        for index in (0, 55, 66, 85):
            data = bytearray(lab.generate("reset"))
            data[index] ^= 1
            with self.assertRaises(ValueError):
                lab.inspect(data)

    def test_cli_and_overwrite_protection(self):
        with tempfile.TemporaryDirectory() as output:
            cmd = [sys.executable, "-I", lab.__file__]
            make = cmd + ["--make", "all", "--out", output]
            subprocess.run(make, check=True, capture_output=True)
            for case in lab.CASES:
                path = Path(output, case + ".pcap")
                self.assertEqual(path.read_bytes(), lab.generate(case))
                subprocess.run(cmd + ["--inspect", str(path)], check=True, capture_output=True)
            self.assertNotEqual(subprocess.run(make, capture_output=True).returncode, 0)


if __name__ == "__main__":
    unittest.main()
