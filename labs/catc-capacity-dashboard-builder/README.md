# Enterprise Network Capacity Dashboard Data Builder (`labs/catc-capacity-dashboard-builder`)

Offline **Python 3.11+ stdlib-only** aggregator verifying Catalyst Center appliance headroom (`DN-SW-APL`/`DN3-HW-APL`/`-L`/`-XL` device, physical port, concurrent endpoint, transient endpoint, and NetFlow limits) alongside site PoE headroom and port utilization alerts.

## Usage
```bash
python3 -B build_capacity_dashboard.py --input sample_input.json
python3 -B -m unittest test_capacity_dashboard.py
```
