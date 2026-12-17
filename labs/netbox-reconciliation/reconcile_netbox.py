#!/usr/bin/env python3
"""NetBox DCIM reconciliation engine with in-process paginated API simulator (stdlib only).

Capabilities:
1. In-process synthetic NetBox REST API simulator serving paginated JSON responses
   ('next' cursor links) with deterministic HTTP 429/504 fault injection and retry/backoff.
2. Duplicate chassis serial reconciliation: distinguishes legitimate StackWise/SVL/VSX
   virtual chassis members from conflicting duplicate serial numbers.
3. Missing interface and LLDP cable reconciliation with termination mismatch detection.
4. Non-destructive convergence_plan proposal output (source fixtures are never mutated).
"""

from __future__ import annotations

import argparse
from collections import defaultdict
from dataclasses import asdict, dataclass
import json
import logging
from pathlib import Path
import sys
import time
from typing import Any
from urllib.parse import parse_qs, urlparse

LOGGER = logging.getLogger("netbox_reconciliation")

VALID_VC_MODES = {"stack", "svl", "vsx"}


class InputSchemaError(ValueError):
    """Raised when NetBox mock data or LLDP discovery JSON fails validation."""


class NetBoxApiError(RuntimeError):
    """Raised when paginated NetBox API requests fail after retries or hit cursor corruption."""


@dataclass(frozen=True)
class SerialFinding:
    """Classification of a shared/duplicate chassis serial number."""

    serial: str
    classification: str  # LEGITIMATE_STACK_SVL_SERIAL or CONFLICTING_DUPLICATE_SERIAL
    severity: str
    devices: list[str]
    sites: list[str]
    virtual_chassis: list[str | None]
    reason: str
    requires_manual_approval: bool


@dataclass(frozen=True)
class ConvergenceProposal:
    """Safe, idempotent REST API change proposal without mutating input files."""

    step: int
    operation: str
    method: str
    endpoint: str
    idempotency_key: str
    risk_level: str
    requires_manual_approval: bool
    preconditions: list[str]
    payload: dict[str, Any]
    rationale: str


@dataclass(frozen=True)
class ReconciliationReport:
    """Complete NetBox reconciliation result and non-destructive convergence plan."""

    status: str  # CONVERGED, PROPOSALS_READY, HOLD_CONFLICTS
    api_stats: dict[str, Any]
    devices_in_netbox: int
    devices_discovered: int
    serial_findings: list[SerialFinding]
    missing_devices: list[str]
    missing_interfaces: list[dict[str, str]]
    missing_cables: list[dict[str, str]]
    cable_mismatches: list[dict[str, Any]]
    in_sync_cables: int
    convergence_plan: list[ConvergenceProposal]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging."""
    numeric = getattr(logging, level.upper(), logging.INFO)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def load_json_checked(path: Path, label: str, required_list_keys: tuple[str, ...]) -> dict[str, Any]:
    """Load JSON and verify required top-level list keys."""
    try:
        raw = path.read_text(encoding="utf-8")
        data = json.loads(raw)
    except OSError as exc:
        raise InputSchemaError(f"Unable to read {label} file '{path}': {exc}") from exc
    except json.JSONDecodeError as exc:
        raise InputSchemaError(f"Malformed JSON in {label} file '{path}': {exc}") from exc

    if not isinstance(data, dict):
        raise InputSchemaError(f"{label} root must be a JSON object.")
    for key in required_list_keys:
        if key not in data or not isinstance(data[key], list):
            raise InputSchemaError(f"{label} missing required list key '{key}'.")
    return data


def validate_lldp_discovery(doc: dict[str, Any]) -> None:
    """Validate structure of discovered_lldp.json devices."""
    seen: set[str] = set()
    for idx, dev in enumerate(doc["devices"]):
        if not isinstance(dev, dict):
            raise InputSchemaError(f"Discovery device index {idx} must be an object.")
        for req in ("hostname", "site", "vendor", "interfaces", "lldp_neighbors"):
            if req not in dev:
                raise InputSchemaError(
                    f"Discovery device '{dev.get('hostname', idx)}' missing required key '{req}'."
                )
        host = str(dev["hostname"]).strip()
        if not host:
            raise InputSchemaError(f"Discovery device index {idx} has empty 'hostname'.")
        if host in seen:
            raise InputSchemaError(f"Duplicate discovered hostname '{host}'.")
        seen.add(host)


class MockNetBoxServer:
    """In-process synthetic NetBox REST API supporting cursor/offset pagination and fault injection."""

    def __init__(
        self,
        dataset: dict[str, Any],
        page_size: int = 2,
        fault_schedule: dict[tuple[str, int], list[dict[str, Any]]] | None = None,
        corrupt_loop_endpoint: str | None = None,
    ) -> None:
        if page_size <= 0:
            raise ValueError("page_size must be positive.")
        self._dataset = dataset
        self._page_size = page_size
        # Map (resource_path, offset) -> queued transient faults [{"status": 429, "retry_after": 0.01}, ...]
        self._faults: dict[tuple[str, int], list[dict[str, Any]]] = {
            k: list(v) for k, v in (fault_schedule or {}).items()
        }
        self._corrupt_loop_endpoint = corrupt_loop_endpoint
        self.request_count = 0
        self.faults_injected = 0

    def get(self, url: str) -> tuple[int, dict[str, str], dict[str, Any]]:
        """Simulate HTTP GET against NetBox paginated endpoints."""
        self.request_count += 1
        parsed = urlparse(url)
        path = parsed.path
        qs = parse_qs(parsed.query)
        offset = int(qs.get("offset", ["0"])[0])
        limit = int(qs.get("limit", [str(self._page_size)])[0])

        endpoint_map = {
            "/api/dcim/devices/": "devices",
            "/api/dcim/interfaces/": "interfaces",
            "/api/dcim/cables/": "cables",
        }
        if path not in endpoint_map:
            return 404, {}, {"detail": f"Unknown NetBox endpoint '{path}'"}

        queued = self._faults.get((path, offset))
        if queued:
            fault = queued.pop(0)
            self.faults_injected += 1
            status = int(fault.get("status", 504))
            headers = {}
            if status == 429:
                headers["Retry-After"] = str(fault.get("retry_after", 0.01))
            detail = fault.get("detail", f"Simulated transient HTTP {status} fault on {path} offset={offset}")
            return status, headers, {"detail": detail}

        items = list(self._dataset[endpoint_map[path]])
        total = len(items)
        page_items = items[offset : offset + limit]
        next_offset = offset + limit
        if self._corrupt_loop_endpoint == path and page_items:
            # Fault hook simulating a broken server returning the exact same next cursor forever
            next_url: str | None = f"https://netbox.example.test{path}?limit={limit}&offset={offset}"
        elif next_offset < total:
            next_url = f"https://netbox.example.test{path}?limit={limit}&offset={next_offset}"
        else:
            next_url = None

        prev_url = (
            f"https://netbox.example.test{path}?limit={limit}&offset={max(0, offset - limit)}"
            if offset > 0
            else None
        )
        return (
            200,
            {},
            {
                "count": total,
                "next": next_url,
                "previous": prev_url,
                "results": page_items,
            },
        )


class NetBoxPaginatedClient:
    """Resilient NetBox client handling pagination, cursor cycle checks, and 429/504 retries."""

    def __init__(
        self,
        server: MockNetBoxServer,
        max_retries: int = 3,
        base_backoff_sec: float = 0.01,
    ) -> None:
        self._server = server
        self._max_retries = max_retries
        self._base_backoff_sec = base_backoff_sec
        self.pages_fetched = 0
        self.retries_performed = 0

    def _get_with_retry(self, url: str) -> dict[str, Any]:
        for attempt in range(self._max_retries + 1):
            status, headers, body = self._server.get(url)
            if status == 200:
                return body
            if status in (429, 504):
                if attempt >= self._max_retries:
                    raise NetBoxApiError(
                        f"NetBox API request failed after {self._max_retries} retries "
                        f"(HTTP {status} on {url}): {body.get('detail', '')}"
                    )
                retry_after = headers.get("Retry-After")
                delay = (
                    min(float(retry_after), 0.25)
                    if retry_after is not None
                    else min(self._base_backoff_sec * (2**attempt), 0.25)
                )
                self.retries_performed += 1
                LOGGER.warning(
                    "HTTP %s from %s (attempt %d/%d); backing off %.3fs.",
                    status,
                    url,
                    attempt + 1,
                    self._max_retries,
                    delay,
                )
                if delay > 0:
                    time.sleep(delay)
                continue
            raise NetBoxApiError(f"Unexpected HTTP {status} from NetBox API on {url}: {body}")

        raise NetBoxApiError(f"Exhausted retries for {url}")

    def fetch_all(self, path: str, limit: int = 2) -> list[dict[str, Any]]:
        """Fetch every page for an endpoint while verifying pagination integrity."""
        next_url: str | None = f"https://netbox.example.test{path}?limit={limit}&offset=0"
        seen_urls: set[str] = set()
        collected: list[dict[str, Any]] = []
        expected_count: int | None = None

        while next_url:
            if next_url in seen_urls:
                raise NetBoxApiError(f"Pagination cursor loop detected at '{next_url}'.")
            seen_urls.add(next_url)

            page = self._get_with_retry(next_url)
            self.pages_fetched += 1
            if expected_count is None:
                expected_count = int(page.get("count", 0))
            results = page.get("results", [])
            if not isinstance(results, list):
                raise NetBoxApiError(f"Malformed paginated results on '{next_url}'.")
            collected.extend(results)
            next_url = page.get("next")

        if expected_count is not None and len(collected) != expected_count:
            raise NetBoxApiError(
                f"Pagination integrity mismatch on {path}: expected {expected_count} items, got {len(collected)}."
            )
        return collected


def reconcile_duplicate_serials(
    discovered_devices: list[dict[str, Any]],
    netbox_devices: list[dict[str, Any]],
) -> list[SerialFinding]:
    """Distinguish legitimate StackWise/SVL/VSX shared chassis serials from true conflicts."""
    # Merge discovered metadata over NetBox baseline by hostname so un-discovered NetBox serial conflicts are also caught
    merged_by_host: dict[str, dict[str, Any]] = {}
    for nb in netbox_devices:
        merged_by_host[nb["name"]] = {
            "hostname": nb["name"],
            "site": nb.get("site"),
            "serial": nb.get("serial"),
            "virtual_chassis": nb.get("virtual_chassis"),
            "vc_position": nb.get("vc_position"),
            "deployment_mode": nb.get("deployment_mode", "standalone"),
        }
    for dev in discovered_devices:
        merged_by_host[dev["hostname"]] = {
            "hostname": dev["hostname"],
            "site": dev.get("site"),
            "serial": dev.get("serial"),
            "virtual_chassis": dev.get("virtual_chassis"),
            "vc_position": dev.get("vc_position"),
            "deployment_mode": dev.get("deployment_mode", "standalone"),
        }

    by_serial: dict[str, list[dict[str, Any]]] = defaultdict(list)
    for item in merged_by_host.values():
        serial = str(item.get("serial") or "").strip()
        if serial:
            by_serial[serial].append(item)

    findings: list[SerialFinding] = []
    for serial, members in sorted(by_serial.items()):
        if len(members) <= 1:
            continue
        hosts = sorted(m["hostname"] for m in members)
        sites = sorted({str(m.get("site") or "unknown") for m in members})
        vcs = sorted({m.get("virtual_chassis") for m in members}, key=lambda x: str(x))
        modes = {str(m.get("deployment_mode") or "standalone").lower() for m in members}
        positions = [m.get("vc_position") for m in members]

        same_vc = len(vcs) == 1 and vcs[0] is not None and str(vcs[0]).strip() != ""
        same_site = len(sites) == 1
        valid_modes = modes.issubset(VALID_VC_MODES)
        unique_positions = (
            all(isinstance(p, int) and not isinstance(p, bool) and p > 0 for p in positions)
            and len(set(positions)) == len(positions)
        )

        if same_vc and same_site and valid_modes and unique_positions:
            findings.append(
                SerialFinding(
                    serial=serial,
                    classification="LEGITIMATE_STACK_SVL_SERIAL",
                    severity="INFO",
                    devices=hosts,
                    sites=sites,
                    virtual_chassis=vcs,
                    reason=(
                        f"Shared chassis serial '{serial}' belongs to valid {sorted(modes)[0].upper()} "
                        f"virtual_chassis '{vcs[0]}' at site '{sites[0]}' with distinct member positions {sorted(positions)}."
                    ),
                    requires_manual_approval=False,
                )
            )
        else:
            findings.append(
                SerialFinding(
                    serial=serial,
                    classification="CONFLICTING_DUPLICATE_SERIAL",
                    severity="CRITICAL",
                    devices=hosts,
                    sites=sites,
                    virtual_chassis=vcs,
                    reason=(
                        f"Conflicting duplicate serial '{serial}' across devices {hosts} "
                        f"(sites={sites}, virtual_chassis={vcs}, modes={sorted(modes)}, positions={positions})."
                    ),
                    requires_manual_approval=True,
                )
            )
    return findings


def _canon_link(dev_a: str, intf_a: str, dev_b: str, intf_b: str) -> tuple[tuple[str, str], tuple[str, str]]:
    end_a = (dev_a, intf_a)
    end_b = (dev_b, intf_b)
    return (end_a, end_b) if end_a <= end_b else (end_b, end_a)


def run_reconciliation(
    client: NetBoxPaginatedClient,
    discovery_doc: dict[str, Any],
    page_size: int = 2,
) -> ReconciliationReport:
    """Fetch paginated NetBox SoT state and produce non-destructive convergence proposals."""
    nb_devices = client.fetch_all("/api/dcim/devices/", limit=page_size)
    nb_interfaces = client.fetch_all("/api/dcim/interfaces/", limit=page_size)
    nb_cables = client.fetch_all("/api/dcim/cables/", limit=page_size)

    discovered_devices = discovery_doc["devices"]
    serial_findings = reconcile_duplicate_serials(discovered_devices, nb_devices)
    conflicting_serial_hosts = {
        host
        for sf in serial_findings
        if sf.classification == "CONFLICTING_DUPLICATE_SERIAL"
        for host in sf.devices
    }

    nb_device_names = {d["name"] for d in nb_devices}
    nb_iface_set = {(i["device"], i["name"]) for i in nb_interfaces}

    # Index existing NetBox cables by endpoint for mismatch checks and canonical link set
    nb_cable_by_endpoint: dict[tuple[str, str], tuple[str, str]] = {}
    nb_cable_links: set[tuple[tuple[str, str], tuple[str, str]]] = set()
    for cab in nb_cables:
        a_end = (cab["a_device"], cab["a_interface"])
        b_end = (cab["b_device"], cab["b_interface"])
        nb_cable_by_endpoint[a_end] = b_end
        nb_cable_by_endpoint[b_end] = a_end
        nb_cable_links.add(_canon_link(a_end[0], a_end[1], b_end[0], b_end[1]))

    proposals: list[ConvergenceProposal] = []
    step = 1

    # 1. Flag conflicting duplicate serials explicitly at top of plan as HOLD actions
    for sf in serial_findings:
        if sf.classification == "CONFLICTING_DUPLICATE_SERIAL":
            proposals.append(
                ConvergenceProposal(
                    step=step,
                    operation="HOLD_SERIAL_CONFLICT",
                    method="HOLD",
                    endpoint="/api/dcim/devices/",
                    idempotency_key=f"serial-conflict:{sf.serial}",
                    risk_level="CRITICAL",
                    requires_manual_approval=True,
                    preconditions=[
                        "Verify physical chassis service tags / RMA replacement history before editing NetBox serials."
                    ],
                    payload={"serial": sf.serial, "conflicting_devices": sf.devices},
                    rationale=sf.reason,
                )
            )
            step += 1

    # 2. Missing devices in NetBox
    missing_devices: list[str] = []
    for dev in sorted(discovered_devices, key=lambda d: d["hostname"]):
        host = dev["hostname"]
        if host not in nb_device_names:
            missing_devices.append(host)
            has_serial_conflict = host in conflicting_serial_hosts
            proposals.append(
                ConvergenceProposal(
                    step=step,
                    operation="CREATE_DEVICE",
                    method="POST",
                    endpoint="/api/dcim/devices/",
                    idempotency_key=f"device:{host}",
                    risk_level="HIGH" if has_serial_conflict else "MEDIUM",
                    requires_manual_approval=True,
                    preconditions=[
                        f"Confirm site '{dev['site']}' and device_type '{dev.get('platform', 'unknown')}' exist in NetBox.",
                        *(
                            [f"Resolve conflicting duplicate serial on {host} first."]
                            if has_serial_conflict
                            else []
                        ),
                    ],
                    payload={
                        "name": host,
                        "site": dev["site"],
                        "device_type": dev.get("platform", "unknown"),
                        "serial": None if has_serial_conflict else dev.get("serial"),
                        "status": "active",
                    },
                    rationale=f"Discovered LLDP device '{host}' is absent from NetBox DCIM.",
                )
            )
            step += 1

    # 3. Missing interfaces
    missing_interfaces: list[dict[str, str]] = []
    for dev in sorted(discovered_devices, key=lambda d: d["hostname"]):
        host = dev["hostname"]
        for intf in sorted(dev.get("interfaces", []), key=lambda i: i["name"]):
            iname = intf["name"]
            if (host, iname) not in nb_iface_set:
                missing_interfaces.append({"device": host, "interface": iname, "type": intf.get("type", "other")})
                proposals.append(
                    ConvergenceProposal(
                        step=step,
                        operation="CREATE_INTERFACE",
                        method="POST",
                        endpoint="/api/dcim/interfaces/",
                        idempotency_key=f"iface:{host}:{iname}",
                        risk_level="LOW",
                        requires_manual_approval=host in missing_devices,
                        preconditions=[f"Ensure device '{host}' exists in NetBox."],
                        payload={
                            "device": host,
                            "name": iname,
                            "type": intf.get("type", "other"),
                            "enabled": True,
                        },
                        rationale=f"Interface '{iname}' observed on '{host}' is missing in NetBox.",
                    )
                )
                step += 1

    # 4. Discovered LLDP links -> deduplicate canonical links and check missing vs mismatched cables
    discovered_links: set[tuple[tuple[str, str], tuple[str, str]]] = set()
    for dev in discovered_devices:
        local_dev = dev["hostname"]
        for nbr in dev.get("lldp_neighbors", []):
            discovered_links.add(
                _canon_link(local_dev, nbr["local_interface"], nbr["remote_device"], nbr["remote_interface"])
            )

    missing_cables: list[dict[str, str]] = []
    cable_mismatches: list[dict[str, Any]] = []
    in_sync_cables = 0

    for end_a, end_b in sorted(discovered_links):
        if (end_a, end_b) in nb_cable_links:
            in_sync_cables += 1
            continue

        existing_a_peer = nb_cable_by_endpoint.get(end_a)
        existing_b_peer = nb_cable_by_endpoint.get(end_b)
        if existing_a_peer is not None or existing_b_peer is not None:
            mismatch = {
                "discovered_a": f"{end_a[0]}:{end_a[1]}",
                "discovered_b": f"{end_b[0]}:{end_b[1]}",
                "netbox_a_existing_peer": f"{existing_a_peer[0]}:{existing_a_peer[1]}" if existing_a_peer else None,
                "netbox_b_existing_peer": f"{existing_b_peer[0]}:{existing_b_peer[1]}" if existing_b_peer else None,
            }
            cable_mismatches.append(mismatch)
            proposals.append(
                ConvergenceProposal(
                    step=step,
                    operation="HOLD_CABLE_MISMATCH",
                    method="HOLD",
                    endpoint="/api/dcim/cables/",
                    idempotency_key=f"cable-mismatch:{end_a[0]}:{end_a[1]}<->{end_b[0]}:{end_b[1]}",
                    risk_level="HIGH",
                    requires_manual_approval=True,
                    preconditions=[
                        "Verify physical patch panel / fiber tracing before deleting stale NetBox cable termination."
                    ],
                    payload=mismatch,
                    rationale=(
                        f"LLDP observes {end_a[0]}:{end_a[1]} <-> {end_b[0]}:{end_b[1]}, "
                        f"conflicting with existing NetBox cable record."
                    ),
                )
            )
            step += 1
        else:
            missing_cables.append(
                {
                    "a_device": end_a[0],
                    "a_interface": end_a[1],
                    "b_device": end_b[0],
                    "b_interface": end_b[1],
                }
            )
            proposals.append(
                ConvergenceProposal(
                    step=step,
                    operation="CREATE_CABLE",
                    method="POST",
                    endpoint="/api/dcim/cables/",
                    idempotency_key=f"cable:{end_a[0]}:{end_a[1]}<->{end_b[0]}:{end_b[1]}",
                    risk_level="LOW",
                    requires_manual_approval=False,
                    preconditions=[
                        f"Ensure both interfaces ({end_a[0]}:{end_a[1]} and {end_b[0]}:{end_b[1]}) exist in NetBox."
                    ],
                    payload={
                        "a_terminations": [{"object_type": "dcim.interface", "device": end_a[0], "name": end_a[1]}],
                        "b_terminations": [{"object_type": "dcim.interface", "device": end_b[0], "name": end_b[1]}],
                        "status": "connected",
                    },
                    rationale=f"LLDP link {end_a[0]}:{end_a[1]} <-> {end_b[0]}:{end_b[1]} has no NetBox cable.",
                )
            )
            step += 1

    has_conflicts = any(p.requires_manual_approval and p.method == "HOLD" for p in proposals)
    if has_conflicts:
        status = "HOLD_CONFLICTS"
    elif proposals:
        status = "PROPOSALS_READY"
    else:
        status = "CONVERGED"

    api_stats = {
        "requests_sent": client._server.request_count,
        "pages_fetched": client.pages_fetched,
        "transient_faults_injected": client._server.faults_injected,
        "retries_performed": client.retries_performed,
    }
    LOGGER.info(
        "Reconciliation finished status=%s pages=%d retries=%d proposals=%d",
        status,
        api_stats["pages_fetched"],
        api_stats["retries_performed"],
        len(proposals),
    )
    return ReconciliationReport(
        status=status,
        api_stats=api_stats,
        devices_in_netbox=len(nb_devices),
        devices_discovered=len(discovered_devices),
        serial_findings=serial_findings,
        missing_devices=missing_devices,
        missing_interfaces=missing_interfaces,
        missing_cables=missing_cables,
        cable_mismatches=cable_mismatches,
        in_sync_cables=in_sync_cables,
        convergence_plan=proposals,
    )


def render_json(report: ReconciliationReport) -> str:
    """Serialize ReconciliationReport to JSON."""
    payload = {
        "status": report.status,
        "api_stats": report.api_stats,
        "devices_in_netbox": report.devices_in_netbox,
        "devices_discovered": report.devices_discovered,
        "in_sync_cables": report.in_sync_cables,
        "serial_findings": [asdict(s) for s in report.serial_findings],
        "missing_devices": report.missing_devices,
        "missing_interfaces": report.missing_interfaces,
        "missing_cables": report.missing_cables,
        "cable_mismatches": report.cable_mismatches,
        "convergence_plan": [asdict(p) for p in report.convergence_plan],
    }
    return json.dumps(payload, indent=2)


def render_markdown(report: ReconciliationReport) -> str:
    """Render ReconciliationReport as Markdown."""
    lines = [
        "# NetBox SoT & LLDP Reconciliation Report",
        "",
        f"- **Status**: `{report.status}`",
        f"- **Devices (NetBox / Discovered)**: `{report.devices_in_netbox}` / `{report.devices_discovered}`",
        f"- **Paginated API Stats**: `requests={report.api_stats['requests_sent']}`, `pages={report.api_stats['pages_fetched']}`, `retries={report.api_stats['retries_performed']}`",
        f"- **In-Sync Cables**: `{report.in_sync_cables}` | **Missing Cables**: `{len(report.missing_cables)}` | **Cable Mismatches**: `{len(report.cable_mismatches)}`",
        f"- **Missing Interfaces**: `{len(report.missing_interfaces)}`",
        "",
        "## Serial Number Reconciliation",
        "",
        "| Classification | Severity | Serial | Devices | Virtual Chassis | Detail |",
        "| --- | --- | --- | --- | --- | --- |",
    ]
    if report.serial_findings:
        for s in report.serial_findings:
            lines.append(
                f"| `{s.classification}` | `{s.severity}` | `{s.serial}` | `{', '.join(s.devices)}` | `{s.virtual_chassis}` | {s.reason} |"
            )
    else:
        lines.append("| `NONE` | `INFO` | `-` | `-` | `-` | No duplicate serials detected. |")

    lines.extend([
        "",
        "## Non-Destructive Convergence Plan",
        "",
        "| Step | Operation | Method | Endpoint | Risk | Manual Approval | Rationale |",
        "| --- | --- | --- | --- | --- | --- | --- |",
    ])
    if report.convergence_plan:
        for p in report.convergence_plan:
            rat = p.rationale.replace("|", "\\|")
            lines.append(
                f"| `{p.step}` | `{p.operation}` | `{p.method}` | `{p.endpoint}` | `{p.risk_level}` | `{p.requires_manual_approval}` | {rat} |"
            )
    else:
        lines.append("| `-` | `NONE` | `-` | `-` | `INFO` | `False` | NetBox DCIM matches LLDP discovery. |")

    lines.extend([
        "",
        "> **Safety Note:** Source fixtures are never mutated. Any `HOLD_*` step blocks blind automated apply until operator approval.",
    ])
    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI arguments."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Reconcile LLDP discovery against a paginated synthetic NetBox REST API."
    )
    parser.add_argument(
        "--netbox-data",
        type=Path,
        default=base_dir / "mock_netbox_api.json",
        help="Path to mock_netbox_api.json (default: bundled fixture).",
    )
    parser.add_argument(
        "--lldp-data",
        type=Path,
        default=base_dir / "discovered_lldp.json",
        help="Path to discovered_lldp.json (default: bundled fixture).",
    )
    parser.add_argument(
        "--page-size",
        type=int,
        default=2,
        help="Simulated REST pagination page size (default: 2).",
    )
    parser.add_argument(
        "--max-retries",
        type=int,
        default=3,
        help="Maximum retries for simulated HTTP 429/504 responses (default: 3).",
    )
    parser.add_argument(
        "--simulate-transient-faults",
        action="store_true",
        help="Inject recoverable HTTP 429 and 504 transient errors into the mock NetBox API.",
    )
    parser.add_argument(
        "--format",
        choices=("markdown", "json"),
        default="markdown",
        help="Stdout / --output format (default: markdown).",
    )
    parser.add_argument("--output", type=Path, help="Optional output file path for selected --format.")
    parser.add_argument("--json-out", type=Path, help="Optional file path to write JSON convergence_plan report.")
    parser.add_argument("--md-out", type=Path, help="Optional file path to write Markdown report.")
    parser.add_argument(
        "--audit-only",
        action="store_true",
        help="Exit with code 0 even when HOLD_CONFLICTS exist (API/input errors still exit non-zero).",
    )
    parser.add_argument(
        "--log-level",
        choices=("DEBUG", "INFO", "WARNING", "ERROR"),
        default="INFO",
        help="Structured logging level on stderr (default: INFO).",
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    """CLI entry point."""
    args = parse_args(argv)
    configure_logging(args.log_level)

    if args.page_size <= 0:
        LOGGER.error("--page-size must be >= 1.")
        return 1

    try:
        netbox_doc = load_json_checked(args.netbox_data, "mock_netbox_api", ("devices", "interfaces", "cables"))
        lldp_doc = load_json_checked(args.lldp_data, "discovered_lldp", ("devices",))
        validate_lldp_discovery(lldp_doc)
    except InputSchemaError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 1

    fault_schedule: dict[tuple[str, int], list[dict[str, Any]]] | None = None
    if args.simulate_transient_faults:
        fault_schedule = {
            ("/api/dcim/devices/", 2): [{"status": 429, "retry_after": 0.01}],
            ("/api/dcim/interfaces/", 0): [{"status": 504, "detail": "Simulated upstream NetBox gateway timeout"}],
        }

    server = MockNetBoxServer(netbox_doc, page_size=args.page_size, fault_schedule=fault_schedule)
    client = NetBoxPaginatedClient(server, max_retries=args.max_retries, base_backoff_sec=0.01)

    try:
        report = run_reconciliation(client, lldp_doc, page_size=args.page_size)
    except NetBoxApiError as exc:
        LOGGER.error("NetBox API failure: %s", exc)
        return 3

    json_txt = render_json(report)
    md_txt = render_markdown(report)
    primary = json_txt if args.format == "json" else md_txt

    try:
        if args.output:
            args.output.parent.mkdir(parents=True, exist_ok=True)
            args.output.write_text(primary + "\n", encoding="utf-8")
        else:
            print(primary)
        if args.json_out:
            args.json_out.parent.mkdir(parents=True, exist_ok=True)
            args.json_out.write_text(json_txt + "\n", encoding="utf-8")
        if args.md_out:
            args.md_out.parent.mkdir(parents=True, exist_ok=True)
            args.md_out.write_text(md_txt + "\n", encoding="utf-8")
    except OSError as exc:
        LOGGER.error("Failed writing report output: %s", exc)
        return 1

    if report.status == "HOLD_CONFLICTS" and not args.audit_only:
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
