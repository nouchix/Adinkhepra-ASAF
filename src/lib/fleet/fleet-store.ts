import fs from 'fs'
import path from 'path'
import crypto from 'crypto'
import os from 'os'

export type CMMCCategory = 'cui' | 'security' | 'crm' | 'out_of_scope' | 'specialized' | 'unclassified'

export interface FleetAsset {
  id: string
  name: string
  host: string
  port: number
  protocol: string
  hostname: string
  os: string
  deviceType: 'server' | 'workstation' | 'network' | 'cloud'
  cmmcCategory: CMMCCategory
  stigProfile: string
  enclave: string
  authMethod: string
  username: string
  status: 'ENROLLED' | 'ACTIVE' | 'OFFLINE'
  sprsImpact: number // Estimated deduction if failing controls
  lastSeen: string
  attestation: {
    dagNode: string
    signature: string
    timestamp: string
    contentHash: string
  }
}

export interface FleetAgentNode {
  agentId: string
  hostname: string
  ip: string
  os: string
  arch: string
  kernelVersion: string
  status: 'ONLINE' | 'OFFLINE' | 'DRIFT_DETECTED'
  cmmcCategory: CMMCCategory
  enclave: string
  stigScore: number // 0-100%
  listeningPorts: number[]
  fipsEnabled: boolean
  pamFaillockConfigured: boolean
  lastHeartbeat: string
  registeredAt: string
  dagNodeId: string
  signature: string
}

// Serverless hosts (Vercel) have a read-only bundle FS: persist to the writable tmp dir there.
// Self-hosted / air-gapped hubs set KHEPRA_FLEET_DATA_DIR to a durable path.
const DATA_DIR =
  process.env.KHEPRA_FLEET_DATA_DIR ||
  (process.env.VERCEL ? path.join(os.tmpdir(), 'khepra-fleet') : path.join(process.cwd(), '.khepra', 'fleet'))
const ASSETS_FILE = path.join(DATA_DIR, 'assets.json')
const AGENTS_FILE = path.join(DATA_DIR, 'agents.json')

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true })
  }
}

export function getAssets(): FleetAsset[] {
  ensureDir()
  if (!fs.existsSync(ASSETS_FILE)) {
    return []
  }
  try {
    const data = fs.readFileSync(ASSETS_FILE, 'utf-8')
    return JSON.parse(data)
  } catch {
    return []
  }
}

export function saveAssets(assets: FleetAsset[]): void {
  ensureDir()
  const tempFile = `${ASSETS_FILE}.${Date.now()}.tmp`
  fs.writeFileSync(tempFile, JSON.stringify(assets, null, 2), 'utf-8')
  fs.renameSync(tempFile, ASSETS_FILE)
}

export function addAssets(newAssets: FleetAsset[]): { added: number; total: number } {
  const existing = getAssets()
  const map = new Map<string, FleetAsset>()
  
  for (const a of existing) {
    map.set(a.id, a)
  }
  
  let addedCount = 0
  for (const na of newAssets) {
    if (!map.has(na.id)) {
      addedCount++
    }
    map.set(na.id, na)
  }

  const updated = Array.from(map.values())
  saveAssets(updated)
  return { added: addedCount, total: updated.length }
}

export function getAgents(): FleetAgentNode[] {
  ensureDir()
  if (!fs.existsSync(AGENTS_FILE)) {
    return []
  }
  try {
    const data = fs.readFileSync(AGENTS_FILE, 'utf-8')
    return JSON.parse(data)
  } catch {
    return []
  }
}

export function saveAgents(agents: FleetAgentNode[]): void {
  ensureDir()
  const tempFile = `${AGENTS_FILE}.${Date.now()}.tmp`
  fs.writeFileSync(tempFile, JSON.stringify(agents, null, 2), 'utf-8')
  fs.renameSync(tempFile, AGENTS_FILE)
}

export function upsertAgent(agent: FleetAgentNode): void {
  const agents = getAgents()
  const idx = agents.findIndex((a) => a.agentId === agent.agentId)
  if (idx >= 0) {
    agents[idx] = agent
  } else {
    agents.push(agent)
  }
  saveAgents(agents)
}

export function generatePqcAttestation(payload: any, enclave: string) {
  const contentHash = crypto.createHash('sha256').update(JSON.stringify(payload)).digest('hex')
  const dagNode = `dag-${crypto.randomUUID().slice(0, 12)}`
  const timestamp = new Date().toISOString()
  
  // HONEST LABEL: unsigned SHA3-256 content digest, NOT an ML-DSA signature.
  // Real ML-DSA-87 signing happens only in the Go ktos-mcp / adinkhepra binaries.
  const signDigest = crypto.createHash('sha3-256')
    .update(`${contentHash}:${enclave}:${timestamp}`)
    .digest('hex')

  return {
    dagNode,
    signature: `SHA3-256-DIGEST(unsigned):${signDigest.slice(0, 64)}`,
    timestamp,
    contentHash
  }
}
