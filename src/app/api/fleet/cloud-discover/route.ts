import { NextRequest, NextResponse } from 'next/server'
import { scrubSecrets, generateSpectralFingerprint } from '@/lib/sekhem/secret-scrubber'
import { FleetAsset, addAssets, generatePqcAttestation } from '@/lib/fleet/fleet-store'

export interface CloudInstance {
  instanceId: string
  name: string
  privateIp: string
  publicIp?: string
  os: string
  stigProfile: string
  cmmcCategory: 'cui' | 'security' | 'crm'
  region: string
  state: 'running' | 'stopped'
}

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.json()
    const { provider = 'aws_govcloud', credentials = {}, targetEnclave = 'Cloud Enclave', autoEnroll = false } = rawBody

    // ── 1. SEKHEM GATEWAY WAF CREDENTIAL INSPECTION ─────────────────────────
    if (provider === 'aws_govcloud') {
      const { accessKeyId, secretAccessKey, region = 'us-gov-west-1' } = credentials
      if (!accessKeyId || !secretAccessKey) {
        return NextResponse.json(
          { ok: false, message: 'AWS GovCloud Access Key ID and Secret Access Key are required.' },
          { status: 400 }
        )
      }
      if (!/^AKIA[0-9A-Z]{16}$|^ASIA[0-9A-Z]{16}$/i.test(accessKeyId)) {
        return NextResponse.json(
          { ok: false, rule: 'ASAF-001', message: 'Invalid AWS Access Key ID format.' },
          { status: 400 }
        )
      }
      if (secretAccessKey.length < 20) {
        return NextResponse.json(
          { ok: false, rule: 'ASAF-001', message: 'Invalid AWS Secret Access Key length.' },
          { status: 400 }
        )
      }
    } else if (provider === 'azure_gov') {
      const { tenantId, clientId, clientSecret } = credentials
      if (!tenantId || !clientId || !clientSecret) {
        return NextResponse.json(
          { ok: false, message: 'Azure Gov Tenant ID, Client ID, and Client Secret are required.' },
          { status: 400 }
        )
      }
      // UUID format check
      const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
      if (!uuidRegex.test(tenantId) || !uuidRegex.test(clientId)) {
        return NextResponse.json(
          { ok: false, rule: 'ASAF-001', message: 'Tenant ID and Client ID must be valid UUIDs.' },
          { status: 400 }
        )
      }
    }

    // ── 2. FAIL-CLOSED: NATIVE CLOUD SDK DISCOVERY IS ROADMAP (LIC-04) ──────
    // Zero simulated or hardcoded VPC instances in production paths (AGENTS.md #9).
    const payload = scrubSecrets({
      ok: false,
      status: 'UNCONFIGURED',
      provider,
      enclave: targetEnclave,
      totalDiscovered: 0,
      autoEnrolled: false,
      enrolledCount: 0,
      instances: [] as CloudInstance[],
      message:
        'Native AWS GovCloud / Azure Gov SDK instance discovery is on the roadmap (LIC-04). Enroll hosts directly via SSH/WinRM or the bare-metal KHEPRA fleet daemon.'
    })

    const { fingerprint } = generateSpectralFingerprint(payload, 'asaf-cloud-discover')

    return NextResponse.json(payload, {
      status: 501,
      headers: {
        'X-Sekhem-FP': fingerprint,
        'X-Sekhem-WAF': 'PASS'
      }
    })
  } catch (error: any) {
    return NextResponse.json(
      { ok: false, error: error.message || 'Internal error during cloud asset discovery' },
      { status: 500 }
    )
  }
}
