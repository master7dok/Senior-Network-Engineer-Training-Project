# NX-OS 64-Bit Upgrade Readiness Gate Evaluator Lab

> **Simulated evidence (`device_tested=0`):** All switch upgrade manifests in `sample_input.json` are synthetic offline fixtures. Zero SSH/SNMP/NX-API calls are executed.

## Objective

Implement a **fail-closed** pre-flight upgrade gate evaluator for Cisco NX-OS 64-bit (`nxos64-cs` Cloud Scale vs `nxos64-msll` Merchant Silicon Low-Latency) switches:

- **64-Bit Image Architecture Parity**: Enforce strict separation between `nxos64-cs.*.bin` and `nxos64-msll.*.bin`.
- **`bootflash:` Space & SHA-512 Verification**: Require sufficient `bootflash:` headroom (`max(4096 MB, image_size_mb + 2048 MB)`) and exact 128-hex-character SHA-512 digest parity.
- **Incompatibility & Backup Gates**: Require `show incompatibility nxos` pass (`0` blockers), local NX-OS `checkpoint`, `copy running-config startup-config`, and off-box backup.
- **vPC Peer Health & Rollback Plan**: Verify `peer_ok` + vPC consistency `success` + peer-link up (for vPC nodes), rollback image/checkpoint availability, and maintenance window duration (`>= estimated + rollback_buffer`).
- **Explicit ISSU Eligibility (Fail-Closed)**: Never assume ISSU is universally valid; require explicit platform support, `show install all impact` non-disruptive confirmation, and zero EPLD/BIOS reloads.
- **`ALL NOT_APPLICABLE -> NO_GO`**: If all gates evaluate to `NOT_APPLICABLE`, the switch verdict is strictly `NO_GO`.

## File Manifest

| File | Purpose |
| --- | --- |
| `check_upgrade_readiness.py` | Fail-closed 9-gate NX-OS 64-bit upgrade evaluator (`json` and `md` outputs). |
| `sample_input.json` | 3 synthetic switches (`dc1-leaf-01` GO disruptive, `dc1-leaf-02-issu-blocked` NO_GO, `dc1-ll-3548-msll-issu` GO ISSU). |
| `test_upgrade_readiness.py` | 7 `unittest` tests covering positive, negative, `ALL NOT_APPLICABLE -> NO_GO`, contradictory, missing-data, boundary, and CLI cases. |
| `README.md` | Schema guide, CLI usage, expected results, and engineering interpretation. |

## Input Schema

Top-level JSON: `{change_id?, switches: [...]}`. Each switch object supports:

| Field | Type | Description |
| --- | --- | --- |
| `hostname`, `platform` | `string` | Unique switch name and Nexus model. |
| `expected_image_family` | `string` | `"nxos64-cs"` or `"nxos64-msll"`. |
| `target_image` | `string` | Staged `.bin` filename on `bootflash:`. |
| `upgrade_mode` | `string` | `"issu"` or `"disruptive"`. |
| `bootflash_free_mb`, `image_size_mb` | `number` | Free `bootflash:` MB and staged image MB. |
| `expected_sha512`, `observed_sha512` | `string` | 128-hex-char SHA-512 digests. |
| `incompatibility_check_passed`, `incompatible_items` | `bool`, `list` | Output summary of `show incompatibility nxos`. |
| `checkpoint_created`, `startup_config_saved`, `offbox_backup_verified` | `bool` | Pre-change configuration safety flags. |
| `vpc_configured`, `vpc_peer_status`, `vpc_consistency_status`, `vpc_peer_link_up` | `bool/string` | vPC peer health attributes. |
| `rollback_plan_verified`, `rollback_image`, `rollback_checkpoint` | `bool/string` | Rollback verification metadata. |
| `window_approved`, `change_freeze_active`, `window_duration_minutes`, `estimated_upgrade_minutes` | `bool/number` | Maintenance window capacity checks. |
| `issu_supported_on_platform`, `issu_impact_non_disruptive`, `epld_or_bios_upgrade_required`, `issu_blockers` | `bool/list` | Explicit ISSU eligibility proofs when `upgrade_mode == "issu"`. |

## Run Commands

### Windows PowerShell

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'; python -B -m unittest discover -s labs/nexus-upgrade-readiness -v
$env:PYTHONDONTWRITEBYTECODE='1'; python -B labs/nexus-upgrade-readiness/check_upgrade_readiness.py --input labs/nexus-upgrade-readiness/sample_input.json --format json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/nexus-upgrade-readiness -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/nexus-upgrade-readiness/check_upgrade_readiness.py --input labs/nexus-upgrade-readiness/sample_input.json --format json
```

## Expected / Documented Output (`Simulated evidence`)

Running against `sample_input.json` returns exit code `2` (`overall_verdict: "NO_GO"`):

- `dc1-leaf-01` (`nxos64-cs`, `disruptive`): `GO` (`8` PASS, `0` FAIL, `1` N/A).
- `dc1-leaf-02-issu-blocked` (`nxos64-cs` expecting switch with `nxos64-msll` staged, `issu`): `NO_GO` (blocked by image mismatch, low bootflash, SHA-512 mismatch, incompatibility failure, unsaved startup-config, unhealthy vPC, missing rollback, tight window, and EPLD/ISSU failure).
- `dc1-ll-3548-msll-issu` (`nxos64-msll`, `issu`): `GO` (`8` PASS, `0` FAIL, `1` N/A).

Exit codes: `0` (`GO`), `1` (input/schema error), `2` (`NO_GO` under default `--fail-on-no-go`).

## Practical Engineering Interpretation

1. **Never Assume ISSU**: Even on platforms that support ISSU in general, EPLD/BIOS updates, certain NX-OS jump paths, or LACP/vPC incompatibilities force a disruptive reload. Always inspect `show install all impact nxos bootflash:<image>` before selecting `non-disruptive`.
2. **Fail-Closed Gate Discipline**: Missing telemetry or `ALL NOT_APPLICABLE` gates never imply safety; the change must hold at `NO_GO` until positive evidence is collected.
3. **Preconditions & Rollback**: Always stage the prior `rollback_image` on `bootflash:`, create `checkpoint <name>`, and enforce the `45`-minute rollback stop-gate (`install all nxos bootflash:<rollback_image>` / `rollback running-config checkpoint <name>`).
