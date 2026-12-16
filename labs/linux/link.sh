#!/usr/bin/env bash
# Run only inside a dedicated Linux training VM. No management interface is used.
set -euo pipefail
for tool in ip tc unshare nsenter ping readlink bash sleep; do
  command -v "$tool" >/dev/null || { echo "Missing: $tool" >&2; exit 1; }
done
if [[ $EUID -ne 0 ]]; then
  echo 'Run as root inside a disposable Linux training VM.' >&2
  exit 1
fi

# Always create a fresh network namespace before creating or moving any link.
exec unshare --net -- bash -euo pipefail -c '
unshare --net -- sleep 1800 &
peer=$!
cleanup() {
  kill "$peer" 2>/dev/null || true
  wait "$peer" 2>/dev/null || true
}
trap cleanup EXIT
here=$(readlink /proc/self/ns/net)
for i in {1..100}; do
  there=$(readlink "/proc/$peer/ns/net") || exit 1
  [[ "$here" != "$there" ]] && break
  sleep 0.02
done
[[ "$here" != "$there" ]] || { echo "Peer namespace unavailable"; exit 1; }
B() { nsenter --net="/proc/$peer/ns/net" -- "$@"; }
ip link set lo up
ip link add eth1 type veth peer name other
ip link set other netns "$peer"
ip address add 192.0.2.1/30 dev eth1
ip link set eth1 up
B ip link set lo up
B ip link set other name eth1
B ip address add 192.0.2.2/30 dev eth1
B ip link set eth1 up
ping -c 2 -W 1 192.0.2.2
B ping -c 2 -W 1 192.0.2.1

case "${1:-measure}" in
  measure)
    echo "Adding 30 ms to A egress"
    tc qdisc add dev eth1 root netem delay 30ms
    ping -c 5 -W 1 192.0.2.2
    tc -s qdisc show dev eth1
    echo "Adding another 30 ms to B egress"
    B tc qdisc add dev eth1 root netem delay 30ms
    ping -c 5 -W 1 192.0.2.2
    B tc -s qdisc show dev eth1
    ;;
  overlay)
    ip link add vx5010 type vxlan id 5010 local 192.0.2.1 remote 192.0.2.2 dev eth1 dstport 4789
    B ip link add vx5010 type vxlan id 5010 local 192.0.2.2 remote 192.0.2.1 dev eth1 dstport 4789
    ip address add 198.51.100.1/30 dev vx5010
    B ip address add 198.51.100.2/30 dev vx5010
    ip link set vx5010 mtu 1450 up
    B ip link set vx5010 mtu 1450 up
    ip -d link show vx5010
    ping -4 -M do -s 1422 -c 3 -W 1 198.51.100.2
    if ping -4 -M do -s 1423 -c 1 -W 1 198.51.100.2; then
      echo "Unexpected reply above the configured MTU" >&2
      exit 1
    fi
    echo "Compare the previous error with the successful 1422-byte probe."
    ;;
  vlan)
    for endpoint in A B; do
      if [[ $endpoint == A ]]; then
        ip link add link eth1 name plant type vlan id 210
        ip address add 198.51.100.1/30 dev plant
        ip link set plant up
      else
        B ip link add link eth1 name plant type vlan id 210
        B ip address add 198.51.100.2/30 dev plant
        B ip link set plant up
      fi
    done
    ping -I plant -c 3 -W 1 198.51.100.2
    ip -d -s link show plant
    ;;
  *) echo "Choose measure, overlay or vlan" >&2; exit 2 ;;
esac
' lab "$@"
