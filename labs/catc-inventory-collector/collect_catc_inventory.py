#!/usr/bin/env python3
"""Offline Catalyst Center Paginated Inventory Collector (Python 3.11+ stdlib)."""
from __future__ import annotations

import argparse
import json
import sys
import time
from pathlib import Path
from typing import Any, Callable


class HttpResponse:
    def __init__(self, status: int, body: dict[str, Any], headers: dict[str, str] | None = None):
        self.status = status
        self.body = body
        self.headers = headers or {}


class MockCatCTransport:
    """Offline mock transport reproducing auth, pagination, 401 expiry, 429 rate-limit, and partial payloads."""

    def __init__(self, scenario: dict[str, Any]):
        self.devices = list(scenario.get("devices", []))
        self.reported_count = int(scenario.get("reported_count", len(self.devices)))
        self.expire_after_calls = scenario.get("expire_after_calls")
        self.rate_limit_on_calls = set(scenario.get("rate_limit_on_calls", []))
        self.always_429 = bool(scenario.get("always_429", False))
        self.calls = 0
        self.valid_token = "SIM-TOKEN-INIT"

    def request(self, method: str, path: str, params: dict[str, Any] | None = None, headers: dict[str, str] | None = None) -> HttpResponse:
        self.calls += 1
        params = params or {}
        headers = headers or {}

        if path == "/dna/system/api/v1/auth/token" and method == "POST":
            if headers.get("X-Bad-Auth"):
                return HttpResponse(401, {"error": "Invalid Basic credentials"})
            self.valid_token = f"SIM-TOKEN-{self.calls}"
            return HttpResponse(200, {"Token": self.valid_token})

        if self.expire_after_calls and self.calls == self.expire_after_calls:
            return HttpResponse(401, {"error": "Token expired"})

        if headers.get("X-Auth-Token") != self.valid_token:
            return HttpResponse(401, {"error": "Unauthorized"})

        if self.always_429 or self.calls in self.rate_limit_on_calls:
            return HttpResponse(429, {"error": "Rate limit exceeded"}, {"Retry-After": "0"})

        if path == "/dna/intent/api/v1/network-device/count":
            return HttpResponse(200, {"response": self.reported_count, "version": "1.0"})

        if path == "/dna/intent/api/v1/network-device":
            offset = int(params.get("offset", 1))
            limit = int(params.get("limit", 500))
            if offset < 1 or limit < 1 or limit > 500:
                return HttpResponse(400, {"error": "Requires offset>=1 and 1<=limit<=500"})
            start = offset - 1
            return HttpResponse(200, {"response": self.devices[start:start + limit], "version": "1.0"})

        return HttpResponse(404, {"error": f"Unknown endpoint {path}"})


def audit_collected_records(records: list[Any]) -> dict[str, Any]:
    trusted, quarantined, corrupt = [], [], []
    for rec in records:
        if not isinstance(rec, dict) or not rec.get("id") or not rec.get("hostname"):
            corrupt.append(rec)
            continue
        col = rec.get("collectionStatus")
        reach = rec.get("reachabilityStatus")
        cleaned = {
            "id": str(rec["id"]),
            "hostname": str(rec["hostname"]),
            "managementIpAddress": str(rec.get("managementIpAddress") or ""),
            "softwareVersion": rec.get("softwareVersion") or "UNCOLLECTED",
            "collectionStatus": col or "UNKNOWN",
            "reachabilityStatus": reach or "UNKNOWN",
        }
        if reach == "Reachable" and col == "Managed":
            trusted.append(cleaned)
        else:
            quarantined.append(cleaned)
    return {"trusted": trusted, "quarantined": quarantined, "corrupt": corrupt}


def collect_inventory(
    transport: MockCatCTransport,
    limit: int = 2,
    max_retries: int = 3,
    sleep_fn: Callable[[float], None] = time.sleep,
) -> dict[str, Any]:
    if not (1 <= limit <= 500):
        raise ValueError("limit must be between 1 and 500")

    token = None

    def refresh_token() -> None:
        nonlocal token
        auth_res = transport.request("POST", "/dna/system/api/v1/auth/token")
        if auth_res.status != 200:
            raise RuntimeError(f"Auth failed with HTTP {auth_res.status}")
        token = auth_res.body["Token"]

    def safe_get(path: str, params: dict[str, Any] | None = None) -> dict[str, Any]:
        nonlocal token
        if token is None:
            refresh_token()
        refreshed = False
        for attempt in range(1, max_retries + 2):
            res = transport.request("GET", path, params=params, headers={"X-Auth-Token": str(token)})
            if res.status == 200:
                return res.body
            if res.status == 401 and not refreshed:
                refreshed = True
                refresh_token()
                continue
            if res.status in (429, 502, 503, 504) and attempt <= max_retries:
                ra = res.headers.get("Retry-After", "0")
                sleep_fn(float(ra) if ra.isdigit() else 0.01 * attempt)
                continue
            raise RuntimeError(f"API GET {path} failed HTTP {res.status}: {res.body}")
        raise RuntimeError(f"Exhausted retries on {path}")

    expected_count = safe_get("/dna/intent/api/v1/network-device/count").get("response")
    if not isinstance(expected_count, int):
        raise ValueError("Malformed count schema: expected int")

    by_id: dict[str, dict[str, Any]] = {}
    raw_corrupt: list[Any] = []
    offset = 1
    while True:
        payload = safe_get("/dna/intent/api/v1/network-device", {"offset": offset, "limit": limit})
        rows = payload.get("response")
        if not isinstance(rows, list):
            raise ValueError("Changed schema: 'response' must be list")
        if not rows:
            break
        for row in rows:
            if isinstance(row, dict) and row.get("id"):
                by_id[str(row["id"])] = row
            else:
                raw_corrupt.append(row)
        if len(rows) < limit:
            break
        offset += limit

    if len(by_id) + len(raw_corrupt) != expected_count:
        raise RuntimeError(f"Truncation mismatch: fetched {len(by_id) + len(raw_corrupt)} vs /count={expected_count}")

    audit = audit_collected_records(list(by_id.values()) + raw_corrupt)
    return {
        "expected_count": expected_count,
        "collected_total": len(by_id) + len(raw_corrupt),
        "trusted_count": len(audit["trusted"]),
        "quarantined_count": len(audit["quarantined"]),
        "corrupt_count": len(audit["corrupt"]),
        "api_calls": transport.calls,
        "audit": audit,
    }


def main() -> int:
    ap = argparse.ArgumentParser(description="Offline Catalyst Center Paginated Collector")
    ap.add_argument("--input", default="sample_input.json")
    ap.add_argument("--limit", type=int, default=2)
    args = ap.parse_args()
    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = collect_inventory(MockCatCTransport(data), limit=args.limit, sleep_fn=lambda _s: None)
        print(json.dumps({k: v for k, v in report.items() if k != "audit"}, indent=2))
        if report["corrupt_count"] > 0:
            return 2
        if report["quarantined_count"] > 0:
            return 1
        return 0
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
