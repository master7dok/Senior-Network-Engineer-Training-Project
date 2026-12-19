# Future Optional Lab Orchestrator API Contract (`FUTURE_LAB_API_CONTRACT.md`)

- **Implementation Status:** **DESIGN CONTRACT ONLY** — **NOT** implemented, **NOT** deployed, and **NOT** required for the offline Senior Network Engineer Hub.
- **Transport Requirement:** If built in the future, run strictly over HTTPS (`TLS 1.2+`) with short-lived user session auth + RBAC. **Never** call Proxmox VE directly from browser JavaScript and **never** commit API tokens or passwords into this repository.

---

## 1. Proposed Endpoints (v1 Draft)

| Method & Path | Purpose | Auth Scope | Idempotency / Safety |
|---|---|---|---|
| `GET /api/v1/health` | Orchestrator health & Proxmox reachability (no secrets returned) | `labs:read` | Safe / read-only |
| `GET /api/v1/labs` | List lab templates matching `LAB_REGISTRY` IDs + live availability | `labs:read` | Safe / read-only |
| `GET /api/v1/instances` | List caller's active lab instances + remaining TTL | `labs:read` | Safe / read-only |
| `POST /api/v1/instances` | Request clone/start of an approved template from golden snapshot | `labs:run` | Requires `Idempotency-Key`; enforces quota & max TTL |
| `GET /api/v1/instances/{id}` | Poll provisioning state (`QUEUED`, `CLONING`, `STARTING`, `READY`, `STOPPING`, `STOPPED`, `FAILED`, `EXPIRED`) | `labs:read` | Safe / read-only |
| `POST /api/v1/instances/{id}/reset` | Roll back instance to golden snapshot | `labs:run` | Explicit confirmation + audit log |
| `DELETE /api/v1/instances/{id}` | Tear down instance and release isolated bridge/VLANs | `labs:run` | Safe to retry (idempotent destroy) |
| `POST /api/v1/instances/{id}/console-ticket` | Issue short-lived single-use console proxy ticket (no persistent creds) | `labs:console` | TTL <= 60s; never logged |

---

## 2. Example Request / Response Contracts (Synthetic — NOT Live)

### `POST /api/v1/instances`
```json
{
  "labId": "clab-bgp-leak",
  "ttlMinutes": 90,
  "snapshot": "golden-v1",
  "confirmIsolatedNetwork": true
}
```
Response (`202 Accepted`):
```json
{
  "instanceId": "lab-inst-example-0001",
  "labId": "clab-bgp-leak",
  "state": "QUEUED",
  "networkProfile": "isolated-no-prod-egress",
  "expiresAt": "2026-12-19T13:00:00Z",
  "simulatedContract": true
}
```

### Standard Error Envelope
```json
{
  "error": {
    "code": "QUOTA_EXCEEDED | LICENSE_NOT_AVAILABLE | TEMPLATE_DISABLED | UNAUTHORIZED | CONFLICT",
    "message": "Human-readable non-sensitive explanation",
    "requestId": "req-0000-example"
  }
}
```

---

## 3. Non-Functional Guarantees Required Before Implementation

1. **Zero Proxmox secrets in browser/repo:** Credentials loaded exclusively from backend environment/vault.
2. **Strict allowlist:** Only pre-approved `labId` templates mapped to immutable Proxmox template VMIDs may be cloned.
3. **Hard network isolation:** Every cloned instance attaches strictly to non-routed lab bridges/VLANs with outbound prod-network deny rules.
4. **Automatic expiration:** Background reaper destroys expired instances even if the browser closes.
5. **Graceful offline degradation:** If the orchestrator is absent/unreachable, the Hub remains 100% usable with `AVAILABLE NOW` browser and Python labs.
