import Link from 'next/link'
import { ArrowRight, Phone, Shield, CheckCircle } from 'lucide-react'
import { QuickEnquiryForm } from '@/components/QuickEnquiryForm'

export const metadata = {
  title: 'Stop Rogue AI Agents | KTOS-MCP Runtime Gate — NouchiX',
  description:
    'Stop prompt-injected and over-privileged AI agents before they execute destructive MCP tool calls. 120 verified tools + FIPS 204 ML-DSA-87 proof.',
}

export default function StopRogueAiPage() {
  return (
    <div className="min-h-screen bg-[#080c14] text-[#f4f6fa] px-6 py-16">
      <div className="mx-auto max-w-4xl space-y-10">
        <div className="flex items-center justify-between text-xs font-mono text-[#94a3b8]">
          <Link href="/" className="hover:text-white">&lt;- Back to NouchiX</Link>
          <a href="tel:+12676561505" className="inline-flex items-center gap-1.5 text-[#00d4ff]">
            <Phone className="h-3.5 w-3.5" /> +1-267-656-1505
          </a>
        </div>

        <div className="space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00d4ff]/40 bg-[#0f1420] px-3.5 py-1 font-mono text-xs text-[#00d4ff]">
            <Shield className="h-3.5 w-3.5" /> PRIMARY OFFER · STOPPING ROGUE AI AGENTS
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-[1.06]">
            Stop Rogue AI Agents Before They Touch Production.
          </h1>
          <p className="text-lg text-[#94a3b8] leading-relaxed">
            Your engineers already connect Claude Code, Cursor, and OpenClaw to internal tools over MCP.
            KTOS-MCP places a fail-closed <code className="text-white">@gate(human)</code> policy boundary and
            FIPS 204 ML-DSA-87 flight recorder in front of every tool call.
          </p>
          <div className="pt-2">
            <a
              href="https://calendly.com/cybersouhimbou"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#00d4ff] px-6 py-3.5 text-sm font-semibold text-[#080c14] hover:opacity-90"
            >
              Claim Free 15-Min Shadow MCP Audit <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          {[
            'Fail-closed @gate(human) on destructive & CUI calls',
            'lmgate mid-stream agent revocation & SEKHEM WAF',
            '2,700+ GHCR open-core pulls · Featured STIGViewer Partner',
          ].map((item) => (
            <div key={item} className="rounded-lg border border-[#23304a] bg-[#0f1420] p-4 flex items-start gap-2.5 text-sm text-[#cbd5e1]">
              <CheckCircle className="h-4 w-4 text-[#10b981] shrink-0 mt-0.5" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-[#23304a] bg-[#0f1420] overflow-hidden shadow-xl">
          <img
            src="/diag-02-agentic-soc-spline.png"
            alt="DIAG-02 Sovereign Agentic SOC & Fail-Closed MCP Gate"
            className="w-full h-auto block"
          />
          <div className="px-4 py-2.5 border-t border-[#23304a] font-mono text-[11px] text-[#94a3b8]">
            DIAG-02 // [01] AGENT EDGE -&gt; [02] LMGATE + SEKHEM WAF -&gt; [03] KTOS-MCP -&gt; [04] ML-DSA-87 DAG
          </div>
        </div>

        <QuickEnquiryForm
          defaultTopic="Stop Rogue AI Agents (KTOS-MCP Audit)"
          heading="Book Your Free Shadow MCP & Agent Risk Audit"
        />
      </div>
    </div>
  )
}
