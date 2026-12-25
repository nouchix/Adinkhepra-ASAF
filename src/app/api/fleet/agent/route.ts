import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'
import { scrubSecrets, generateSpectralFingerprint } from '@/lib/sekhem/secret-scrubber'
import {
  getAgents,
  saveAgents,
  upsertAgent,
  generatePqcAttestation,
  FleetAgentNode
} from '@/lib/fleet/fleet-store'

// Fail closed: enrollment requires an operator-provisioned secret. Never a hardcoded default,
// never returned by any GET endpoint (AGENTS.md #9 / #11).
const ENROLLMENT_SECRET = process.env.KHEPRA_FLEET_SECRET || ''

export async function GET() {
  const storedAgents = getAgents()
  const agentMap = new Map<string, FleetAgentNode>()

  for (const a of storedAgents) {
    agentMap.set(a.hostname, a)
  }

  const agents = Array.from(agentMap.values())

  // Update real-time online status based on 120-second heartbeat window
  const now = Date.now()
  const enhancedAgents = agents.map((ag) => {
    const ageMs = now - new Date(ag.lastHeartbeat).getTime()
    return {
      ...ag,
      status: ageMs < 120000 ? 'ONLINE' : 'OFFLINE'
    }
  })

  return NextResponse.json({
    ok: true,
    enrollmentConfigured: ENROLLMENT_SECRET.length > 0,
    totalAgents: enhancedAgents.length,
    onlineAgents: enhancedAgents.filter((a) => a.status === 'ONLINE').length,
    agents: enhancedAgents
  })
}

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.json()
    const { action = 'heartbeat' } = rawBody

    // ── ACTION: ENROLL ───────────────────────────────────────────────────────
    if (action === 'enroll') {
      const { token, hostname, ip, os, arch, kernelVersion, enclave = 'Default-Enclave' } = rawBody

      if (!ENROLLMENT_SECRET) {
        return NextResponse.json(
          { ok: false, rule: 'ASAF-000', message: 'Fleet enrollment is not configured on this hub (KHEPRA_FLEET_SECRET unset).' },
          { status: 503 }
        )
      }
      if (token !== ENROLLMENT_SECRET) {
        return NextResponse.json(
          { ok: false, rule: 'ASAF-001', message: 'Unauthorized: Invalid enclave enrollment token.' },
          { status: 401 }
        )
      }

      if (!hostname || !ip) {
        return NextResponse.json(
          { ok: false, message: 'Agent registration requires hostname and ip.' },
          { status: 400 }
        )
      }

      const agentId = `agent-${hostname.toLowerCase().replace(/[^a-z0-9]/g, '-')}-${crypto.randomUUID().slice(0, 6)}`
      const attestation = generatePqcAttestation(
        { agentId, hostname, ip, os, enclave },
        enclave
      )

      const newAgent: FleetAgentNode = {
        agentId,
        hostname: hostname.trim(),
        ip: ip.trim(),
        os: os || 'Linux / Sovereign OS',
        arch: arch || 'x86_64',
        kernelVersion: kernelVersion || 'generic-kernel',
        status: 'ONLINE',
        cmmcCategory: 'cui',
        enclave,
        stigScore: 95,
        listeningPorts: [22],
        fipsEnabled: true,
        pamFaillockConfigured: true,
        lastHeartbeat: new Date().toISOString(),
        registeredAt: new Date().toISOString(),
        dagNodeId: attestation.dagNode,
        signature: attestation.signature
      }

      upsertAgent(newAgent)

      const payload = scrubSecrets({
        ok: true,
        agentId,
        sessionToken: crypto.randomBytes(24).toString('hex'),
        dagNodeId: attestation.dagNode,
        signature: attestation.signature,
        status: 'ENROLLED',
        message: `Agent ${hostname} (${ip}) successfully registered to ${enclave}.`
      })

      const { fingerprint } = generateSpectralFingerprint(payload, 'asaf-agent-enroll')

      return NextResponse.json(payload, {
        status: 200,
        headers: { 'X-Sekhem-FP': fingerprint }
      })
    }

    // ── ACTION: HEARTBEAT ────────────────────────────────────────────────────
    if (action === 'heartbeat') {
      const { agentId, listeningPorts = [], fipsEnabled, pamFaillockConfigured, stigScore } = rawBody
      if (!agentId) {
        return NextResponse.json({ ok: false, message: 'agentId is required for heartbeat' }, { status: 400 })
      }

      const agents = getAgents()
      const existing = agents.find((a) => a.agentId === agentId)

      if (existing) {
        existing.lastHeartbeat = new Date().toISOString()
        existing.status = 'ONLINE'
        if (Array.isArray(listeningPorts)) existing.listeningPorts = listeningPorts
        if (typeof fipsEnabled === 'boolean') existing.fipsEnabled = fipsEnabled
        if (typeof pamFaillockConfigured === 'boolean') existing.pamFaillockConfigured = pamFaillockConfigured
        if (typeof stigScore === 'number') existing.stigScore = stigScore

        upsertAgent(existing)
      }

      return NextResponse.json({
        ok: true,
        agentId,
        serverTime: new Date().toISOString(),
        tasks: [] // Distributed query tasks (FleetDM style)
      })
    }

    return NextResponse.json({ ok: false, message: 'Unknown agent action' }, { status: 400 })
  } catch (error: any) {
    return NextResponse.json(
      { ok: false, error: error.message || 'Internal error in sovereign agent hub' },
      { status: 500 }
    )
  }
}
