# Changelog

All notable changes to **claude-mesh** are documented here. This project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0]

Initial release.

### Added
- **Background-agent lifecycle.** `spawnAgent`, `listAgents`, `stopAgent`, `agentLogs`,
  `attachCommand` over `claude --bg` / `claude agents` / `claude attach` / `claude logs` /
  `claude stop`, with background-job-id parsing, the `bypassPermissions`→`acceptEdits`
  disclaimer fallback, `--strict-mcp-config` by default, and an `acceptEdits`-safe default
  tool set (no `Bash`, which would block a `--bg` agent at boot).
- **Session discovery.** `listSessions`, `findSession`, `isSessionAlive`, and
  `preseedProjectMcpTrust` (an atomic, idempotent pre-seed of a login's `.claude.json` so a
  `--bg` agent boots unattended in a project that ships a `.mcp.json`).
- **Messaging gateway.** `MeshGateway` — a long-lived `claude -p` relay session with
  `start`/`send`/`receive`/`stop`, a per-session nonce that makes control lines unforgeable
  by peer-supplied text, strict READY detection, restart/backoff, and orphan-free teardown.
- **Cross-account bridge.** `MeshBridge` — mirrors mesh session-registry entries across
  logins so agents on different `CLAUDE_CONFIG_DIR`s can discover each other; only ever
  deletes copies it wrote, and skips pruning on an incomplete read.

### Notes
- Requires Claude Code CLI ≥ 2.1.224, macOS or Linux. Unofficial; depends on Claude Code
  CLI behavior and some undocumented on-disk formats — pin to a known version for the bridge.
