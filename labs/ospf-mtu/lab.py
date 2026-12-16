"""Operator for the two local, explicitly labelled training containers only."""
import argparse
import json
from pathlib import Path
import subprocess
import sys
import time


ROOT = Path(__file__).resolve().parent
IMAGE = "quay.io/frrouting/frr:10.7.1"
DOCKER = ["docker", "--host", "unix:///var/run/docker.sock"]


def check(condition, message):
    if not condition:
        raise ValueError(message)


def preflight():
    spec = json.loads((ROOT / "mtu.clab.yml").read_text(encoding="utf-8"))
    check(spec["name"] == "academy-mtu", "unexpected lab name")
    topology = spec["topology"]
    check(set(topology["nodes"]) == {"r1", "r2"}, "expected exactly two routers")
    ends = [{"node": r, "interface": "eth1"} for r in ("r1", "r2")]
    check(topology["links"] == [{"type": "veth", "endpoints": ends, "mtu": 1500}],
          "expected one local 1500-byte link")
    for i in (1, 2):
        node = topology["nodes"][f"r{i}"]
        check(node == {"kind": "frr", "image": IMAGE, "daemons": ["ospfd"],
                       "startup-config": f"r{i}.conf",
                       "labels": {"academy.exercise": "ospf-mtu-v1"}}, "unexpected node fields")
        lines = (ROOT / node["startup-config"]).read_text(encoding="utf-8").splitlines()
        commands = [s.strip() for s in lines if s.strip() and s.strip() != "!"]
        check(commands == [f"hostname r{i}", "interface lo", f"ip address 10.255.0.{i}/32",
                           "ip ospf area 0.0.0.0", "interface eth1", f"ip address 192.0.2.{i}/30",
                           "ip ospf network point-to-point", "ip ospf area 0.0.0.0",
                           "router ospf", f"ospf router-id 10.255.0.{i}",
                           "passive-interface lo", "end"], f"unexpected r{i} startup commands")


def docker(*args):
    return subprocess.check_output([*DOCKER, *args], text=True, timeout=15)


def identify(i):
    name = f"clab-academy-mtu-r{i}"
    obj = json.loads(docker("container", "inspect", name))[0]
    check(obj["Name"] == "/" + name and obj["State"]["Running"], "wrong or stopped container")
    check(obj["Config"]["Image"] == IMAGE and
          obj["Config"]["Labels"].get("academy.exercise") == "ospf-mtu-v1",
          "image or exercise label mismatch")
    cid = obj["Id"]
    addr = docker("exec", cid, "ip", "-4", "addr", "show", "dev", "eth1")
    check(f"inet 192.0.2.{i}/30 " in addr, "unexpected transit address")
    return cid


def observe(cid, i):
    def show(command):
        return docker("exec", cid, "vtysh", "-c", command)
    link = docker("exec", cid, "ip", "link", "show", "dev", "eth1")
    peers = show("show ip ospf neighbor")
    routes = show("show ip route ospf")
    interface = show("show ip ospf interface eth1")
    peer = f"10.255.0.{3 - i}"
    state = next((line for line in peers.splitlines() if line.split()[:1] == [peer]), "")
    print(f"--- r{i} ---", link, interface, peers, routes, sep="\n")
    return link, state, peer + "/32" in routes


def qualifies(rows, broken):
    for i, (link, state, learned) in enumerate(rows):
        mtu = 1400 if broken and i == 1 else 1500
        if f"mtu {mtu} " not in link or not state:
            return False
        if broken:
            if not any(x in state.lower() for x in ("exstart", "exchange")) or learned:
                return False
        elif "full" not in state.lower() or not learned:
            return False
    return True


def run(action):
    preflight()
    if action == "check":
        print("PASS static topology and both startup configuration contracts")
        return
    check(sys.platform.startswith("linux"), "live operations require the isolated Linux lab host")
    ids = [identify(1), identify(2)]
    if action in ("inject", "repair"):
        if action == "inject":
            baseline = [observe(cid, i) for i, cid in enumerate(ids, 1)]
            check(qualifies(baseline, False), "healthy baseline required before injection")
        target = "1400" if action == "inject" else "1500"
        def link(*args):
            docker("exec", ids[1], "ip", "link", "set", "dev", "eth1", *args)
        try:
            link("down")
            link("mtu", target)
        finally:
            link("up")
        print(f"r2 eth1 requested MTU {target}. Verify after reconvergence.")
        return
    consecutive = 0
    for attempt in range(25):
        rows = [observe(cid, i) for i, cid in enumerate(ids, 1)]
        if action == "show":
            return
        consecutive = consecutive + 1 if qualifies(rows, action == "broken") else 0
        if consecutive >= 2:
            print("PASS", action, "observed twice")
            return
        if attempt < 24:
            time.sleep(3)
    raise ValueError("state did not match twice. Review both interfaces and peer transitions")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=["check", "show", "healthy", "inject", "broken", "repair"])
    try:
        run(parser.parse_args().action)
    except (ValueError, KeyError, OSError, subprocess.SubprocessError) as error:
        parser.error(str(error))
