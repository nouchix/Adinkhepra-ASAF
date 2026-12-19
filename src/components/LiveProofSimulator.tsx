'use client'

import { useState } from 'react'
import { Play, ShieldCheck, ArrowRight } from 'lucide-react'

const SCENARIOS = [
  {
    id: 'mcp',
    label: '1. Rogue MCP Tool Call',
    badge: 'BLOCKED · @gate(human)',
    req: `// Claude Code / Cursor agent invokes destructive tool
{
  "tool": "remediate_control",
  "annotations": { "destructiveHint": true },
  "target": "prod-pam-faillock"
}`,
    res: `[KTOS-MCP] DestructiveIsHumanGated -> REQUIRE_APPROVAL
  GateFloor:  true (fail-closed)
  DAG Seal:   ML-DSA-87 · seq #8841 · offline verify OK`,
  },
  {
    id: 'sprs',
    label: '2. SPRS / STIG Machine Proof',
    badge: 'ATTESTED · OSCAL 1.2.3',
    req: `$ adinkhepra opencontrols pull-bundle \\
  --profile rhel10-v1r2 --enclave scif-alpha
$ adinkhepra export --format oscal,emass`,
    res: `[OPENCONTROLS] CKLB + JSON-LD snapshot_id=v1r2
  Mappings:   19,943 DISA STIG / CCI / NIST rows (14,099 with CMMC practices)
  Export:     oscal-1.2.3.json + emass-import.xml
  Signature:  ML-DSA-87 (FIPS 204) · 0 egress`,
  },
]

export function LiveProofSimulator() {
  const [active, setActive] = useState(SCENARIOS[0])

  return (
    <div className="mt-10 rounded-xl border border-[#23304a] bg-[#0f1420] overflow-hidden shadow-2xl">
      <div className="border-b border-[#23304a] px-5 py-3 flex flex-wrap items-center justify-between gap-3 bg-[#080c14]">
        <div className="flex items-center gap-2 font-mono text-xs text-[#00d4ff]">
          <Play className="h-3.5 w-3.5" /> LIVE PROOF SIMULATOR · TEST MCP + STIG ATTESTATION
        </div>
        <div className="flex flex-wrap gap-2">
          {SCENARIOS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(s)}
              className={`px-3 py-1 rounded font-mono text-[11px] border transition-colors ${
                active.id === s.id
                  ? 'border-[#00d4ff] bg-[#00d4ff]/15 text-white'
                  : 'border-[#23304a] bg-[#0f1420] text-[#94a3b8] hover:text-white'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#23304a]">
        <pre className="p-5 text-xs font-mono text-[#e2e8f0] whitespace-pre-wrap leading-relaxed m-0">{active.req}</pre>
        <div className="p-5 bg-[#080c14]/60">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[11px] text-[#94a3b8] flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#10b981]" /> CRYPTOGRAPHIC RULING
            </span>
            <span className="font-mono text-[10.5px] px-2 py-0.5 rounded border border-[#10b981]/40 bg-[#10b981]/10 text-[#10b981]">
              {active.badge}
            </span>
          </div>
          <pre className="text-xs font-mono text-[#10b981] whitespace-pre-wrap leading-relaxed m-0">{active.res}</pre>
        </div>
      </div>

      <div className="border-t border-[#23304a] px-5 py-3 bg-[#080c14] flex flex-wrap items-center justify-between gap-3 text-xs">
        <span className="text-[#94a3b8]">Real UI: CMMC DAG Constellation &amp; Evidence Export</span>
        <a
          href="https://www.souhimbou.ai/pricing"
          className="inline-flex items-center gap-1.5 text-[#00d4ff] font-medium hover:underline"
        >
          Start Free or Upgrade Pro ($19/mo) <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  )
}
