# claude-mesh — verification record

All gates run locally against Claude Code CLI 2.1.226 (macOS).

## Build gates

| Gate | Command | Result |
| --- | --- | --- |
| Typecheck | `npm run typecheck` (`tsc --noEmit`, strict, ES2022, noUncheckedIndexedAccess) | exit 0, zero diagnostics |
| Unit tests | `npm test` (vitest) | 17/17 passing (protocol: nonce-gated RELAY/INBOUND parsing incl. forgery resistance, applyProjectMcpTrust idempotency + array-guard, validateSendInput, naming, entry parsing) |
| Build | `npm run build` (tsup) | ESM + CJS + DTS all succeed; `dist/cli.js` carries the `#!/usr/bin/env node` shebang |

## Live smoke test (built `dist/index.cjs` against real `claude --bg`)

| Step | Result |
| --- | --- |
| `spawnAgent({ name:'cm-smoke', prompt:… })` | ok — jobId returned |
| `listAgents()` | agent present, state `working` |
| `listSessions()` | entry registered **with a messaging socket** (a real mesh peer) |
| `stopAgent(jobId)` | ok |

Confirms the decoupled library drives `claude --bg`, registers a discoverable/messageable
mesh peer, and manages the full lifecycle end-to-end.

## Design notes

- Extracted and decoupled from an internal orchestrator's mesh subsystem. Orchestrator-only
  behavior intentionally dropped for a standalone library: quota-aware account placement,
  the persisted worker state file, frontier/overage model gating, and the config-file
  lockfile (there is no co-running gateway rewriting `.claude.json` here). The caller names
  the account via `configDir`.
- Security: the gateway prepends a per-session 128-bit nonce to every `RELAY_RESULT` /
  `INBOUND` control line; the nonce never appears in a message sent to a peer, so
  peer-supplied text cannot forge a control line (covered by a unit test).
- Data safety: the cross-account bridge only ever deletes files it wrote (`ccoMirror`
  marker), skips pruning on an incomplete directory read, and canonicalizes participant
  dirs so a symlink/`./` alias can't make it delete a genuine session entry.
