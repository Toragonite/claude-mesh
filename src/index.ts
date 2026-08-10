/**
 * claude-mesh — spawn, manage, and message Claude Code background agents (`claude --bg`)
 * from Node, over Claude Code's own cross-session messaging.
 *
 * Unofficial. This library shells out to your local `claude` CLI and reads local files;
 * it never reads or handles your credentials, and makes no network calls of its own.
 *
 * Three layers, each usable on its own:
 *   - agents:  spawn / list / attach / logs / stop background agents + session discovery.
 *   - gateway: a relay session that sends to and receives from peer sessions (MeshGateway).
 *   - bridge:  make agents on different logins discover each other (MeshBridge).
 */

export type {
  MeshAccount,
  ClaudeEnv,
  SpawnOptions,
  AgentHandle,
  AgentInfo,
  SessionEntry,
  InboundMessage,
  SendResult,
  GatewayState,
  BridgeStatus,
} from './types';

// Background-agent lifecycle + session discovery.
export {
  spawnAgent,
  listAgents,
  stopAgent,
  agentLogs,
  attachCommand,
  preseedProjectMcpTrust,
  listSessions,
  findSession,
  isSessionAlive,
} from './agents';

// Cross-session messaging relay.
export { MeshGateway, createGateway } from './gateway';

// Cross-account discovery bridge.
export { MeshBridge } from './bridge';

// Protocol helpers — for callers building their own coordination on top.
export {
  MESH_MIN_CLAUDE_VERSION,
  MESH_PEER_PROTOCOL,
  MESH_NAME_PREFIX,
  meshPlatformSupported,
  resolveConfigDir,
  sessionsDir,
  accountConfigFile,
  gatewayName,
  agentName,
  workspaceHash,
  parseSessionEntry,
  isPidAlive,
  isMirrorableEntry,
  applyProjectMcpTrust,
  renderInboundMessage,
  validateSendInput,
  newGatewayNonce,
} from './protocol';
