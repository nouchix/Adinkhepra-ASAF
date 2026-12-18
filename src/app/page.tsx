'use client'

import Link from 'next/link'
import {
  Shield, ArrowRight, ExternalLink, Award, Lock,
  Terminal, Cpu, Layers, CheckCircle, Calendar, FileCheck
} from 'lucide-react'

const CALENDLY_URL = 'https://calendly.com/cybersouhimbou'
const PRO_STRIPE_URL = 'https://buy.stripe.com/cNi4gz2bM4oWe3FafF9ws07'
const SPLINE_URL = 'https://my.spline.design/untitled-4NNoJRuZ2weT4oKFpEkQmuDT/'

const PRODUCT_DOORS = [
  {
    badge: '01 · MCP SAAS CONTROL PLANE',
    domain: 'souhimbou.ai',
    title: 'KTOS-MCP & Agentic SOC',
    price: '$0 / $19 / $499 / $2,999',
    desc: 'Govern every AI agent MCP tool call with fail-closed gates, 113 verified tools, lmgate containment, and offline-verifiable FIPS 204 ML-DSA-87 flight records.',
    primaryCta: 'Launch KTOS-MCP SaaS',
    primaryHref: 'https://www.souhimbou.ai',
    secondaryCta: 'Upgrade Pro ($19/mo)',
    secondaryHref: PRO_STRIPE_URL,
    accent: 'text-[#00d4ff] border-[#00d4ff]/35 bg-[#00d4ff]/10',
  },
  {
    badge: '02 · SOVEREIGN DIB STUDIO',
    domain: 'adinkhepra.com',
    title: 'KHEPRA Sovereign Defense Visual Studio',
    price: 'Community MSI & Air-Gap',
    desc: 'Defend your SPRS score with signed machine proof: 14-OS DISA STIG checks (19,943 relational mappings), bilateral APDL remediation, and signed OpenControls CKLB air-gap bundles.',
    primaryCta: 'Open Sovereign Studio',
    primaryHref: 'https://adinkhepra.com',
    secondaryCta: 'Book SPRS Walkthrough',
    secondaryHref: CALENDLY_URL,
    accent: 'text-[#d4a934] border-[#d4a934]/35 bg-[#d4a934]/10',
  },
  {
    badge: '03 · OPEN STANDARD & MBSE',
    domain: 'mcpml.dev',
    title: 'MCP-ML Specification (SysML v2)',
    price: 'Open Specification v0.2',
    desc: 'Git-native SysML v2 profile mirrored to MCP 2026-07-28. Compiles deterministic gate rules into APDL controls, NIST OSCAL 1.2.3 component definitions, and ML-DSA-87 DAG proofs.',
    primaryCta: 'Explore 2D/3D Spec',
    primaryHref: 'https://mcpml.dev',
    secondaryCta: 'Read SDSS Whitepaper',
    secondaryHref: 'https://mcpml.dev/whitepaper.html',
    accent: 'text-[#10b981] border-[#10b981]/35 bg-[#10b981]/10',
  },
]

const CREDENTIALS = [
  { label: 'Featured Partner', value: 'STIGViewer.com (OpenControls VAR)' },
  { label: 'Open-Core Traction', value: '2,700+ GHCR Container Pulls' },
  { label: 'MCP Tool Surface', value: '113 Verified Tools (pkg/mcp)' },
  { label: 'STIG / CMMC Matrix', value: '19,943 Relational Mappings' },
  { label: 'SDVOSB Status', value: 'SDVOSB-Eligible (VetCert Pending)' },
  { label: 'Founder Clearance', value: 'Active DoD Secret · Signal Corps 25S' },
  { label: 'SAM.gov UEI / EIN', value: '24M6XQCZLYM7 · EIN 99-0529252' },
  { label: 'Patent Pending', value: 'U.S. Prov. 63/942,886 (EFS 73565085)' },
]

export default function NouchiXCorporatePage() {
  return (
    <div className="min-h-screen bg-[#080c14] text-[#f4f6fa] font-sans selection:bg-[#d4a934]/30">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#23304a] bg-[#080c14]/90 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 font-mono text-sm font-semibold tracking-wider">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded bg-[#d4a934] text-[#080c14] font-bold">
              N
            </span>
            <span>NOUCHIX</span>
            <span className="text-[#94a3b8] font-normal hidden sm:inline">// SecRed Knowledge Inc.</span>
          </Link>

          <nav className="flex flex-wrap items-center gap-5 text-sm text-[#94a3b8]">
            <a href="https://www.souhimbou.ai" className="hover:text-[#00d4ff] transition-colors">KTOS-MCP SaaS</a>
            <a href="https://adinkhepra.com" className="hover:text-[#d4a934] transition-colors">KHEPRA Sovereign Defense Visual Studio</a>
            <a href="https://mcpml.dev" className="hover:text-[#10b981] transition-colors">MCP-ML Spec</a>
            <Link href="/whitepaper" className="hover:text-white transition-colors">Whitepaper</Link>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#d4a934] px-3.5 py-2 text-xs font-semibold text-[#080c14] hover:bg-[#e0b846] transition-colors"
            >
              Book Briefing <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6">
        {/* Hero */}
        <section className="py-16 md:py-20 border-b border-[#23304a]">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#23304a] bg-[#0f1420] px-3.5 py-1.5 font-mono text-xs text-[#d4a934]">
            <Award className="h-3.5 w-3.5" />
            SECRED KNOWLEDGE INC. (d/b/a NOUCHIX) · FEATURED STIGVIEWER PARTNER
          </div>

          <h1 className="mt-6 text-4xl md:text-6xl font-bold tracking-tight leading-[1.05] max-w-4xl">
            Cryptographic Proof for{' '}
            <span className="text-[#00d4ff]">Defense Systems</span> &amp;{' '}
            <span className="text-[#d4a934]">Autonomous AI</span>.
          </h1>

          <p className="mt-5 max-w-3xl text-lg text-[#94a3b8] leading-relaxed">
            We author open post-quantum governance standards (<strong className="text-white">MCP-ML</strong>),
            ship deterministic MCP agent controls (<strong className="text-white">KTOS-MCP</strong>), and
            deliver air-gap-capable CMMC Level 2 / DISA STIG evidence engines (<strong className="text-white">KHEPRA Sovereign Defense Visual Studio</strong>).
            Every ruling is sealed with <strong className="text-[#10b981]">FIPS 204 ML-DSA-87</strong> and verifiable offline.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="https://www.souhimbou.ai/pricing"
              className="inline-flex items-center gap-2 rounded-md bg-[#00d4ff] px-5 py-3 text-sm font-semibold text-[#080c14] hover:opacity-90 transition-opacity"
            >
              Start Free or Upgrade Pro ($19/mo) <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[#d4a934] bg-[#d4a934]/10 px-5 py-3 text-sm font-semibold text-[#d4a934] hover:bg-[#d4a934]/20 transition-colors"
            >
              <Calendar className="h-4 w-4" /> Claim Free 15-Min Shadow MCP Audit
            </a>
            <a
              href="https://www.stigviewer.com/partners"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[#23304a] bg-[#0f1420] px-5 py-3 text-sm font-medium text-[#f4f6fa] hover:border-[#00d4ff]/50 transition-colors"
            >
              STIGViewer Partner Listing <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          {/* Live Spline 3D Control Plane */}
          <div className="mt-10 rounded-xl border border-[#23304a] bg-[#0f1420] overflow-hidden shadow-2xl">
            <iframe
              src={SPLINE_URL}
              title="KHEPRA & MCP-ML 3D Control Plane"
              className="w-full h-[440px] border-0 block bg-[#080c14]"
              loading="eager"
            />
            <div className="px-4 py-2.5 border-t border-[#23304a] flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#94a3b8]">
              <span>INTERACTIVE 3D CONTROL PLANE (SPLINE) // DISCOVER -&gt; FAIL-CLOSED GATE -&gt; APDL / OSCAL 1.2.3 -&gt; ML-DSA-87 DAG</span>
              <a href="https://mcpml.dev" className="text-[#00d4ff] hover:underline">
                Inspect Full MCP-ML Architecture -&gt;
              </a>
            </div>
          </div>
        </section>

        {/* Three Product Doors */}
        <section className="py-16 border-b border-[#23304a]">
          <div className="font-mono text-xs uppercase tracking-widest text-[#d4a934]">
            01 // THREE PRODUCT SURFACES · ZERO OVERLAP
          </div>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">Choose Your Entry Point</h2>
          <p className="mt-2 text-sm text-[#94a3b8] max-w-2xl">
            NouchiX separates open specification, governed SaaS MCP control, and sovereign DIB air-gap execution into three dedicated surfaces.
          </p>

          <div className="mt-8 grid md:grid-cols-3 gap-5">
            {PRODUCT_DOORS.map((door) => (
              <div
                key={door.domain}
                className="rounded-xl border border-[#23304a] bg-[#0f1420] p-6 flex flex-col justify-between hover:border-[#00d4ff]/40 transition-colors"
              >
                <div>
                  <div className={`inline-flex px-2.5 py-1 rounded-full border font-mono text-[10.5px] font-semibold ${door.accent}`}>
                    {door.badge}
                  </div>
                  <div className="mt-3 font-mono text-xs text-[#94a3b8]">{door.domain}</div>
                  <h3 className="mt-1 text-xl font-bold text-white">{door.title}</h3>
                  <div className="mt-2 font-mono text-xs text-[#d4a934]">{door.price}</div>
                  <p className="mt-3 text-sm text-[#94a3b8] leading-relaxed">{door.desc}</p>
                </div>

                <div className="mt-6 flex flex-col gap-2">
                  <a
                    href={door.primaryHref}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-[#161d2f] border border-[#23304a] px-4 py-2.5 text-sm font-semibold text-white hover:border-[#00d4ff] transition-colors"
                  >
                    {door.primaryCta} <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={door.secondaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 text-xs text-[#94a3b8] hover:text-white py-1.5"
                  >
                    {door.secondaryCta} <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Federal & Cryptographic Trust Ledger */}
        <section className="py-16 border-b border-[#23304a]">
          <div className="font-mono text-xs uppercase tracking-widest text-[#00d4ff]">
            02 // VERIFIED CORPORATE &amp; FEDERAL CREDENTIALS
          </div>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">Built for Prime Contractors, Contracting Officers &amp; CISOs</h2>

          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CREDENTIALS.map((item) => (
              <div key={item.label} className="rounded-lg border border-[#23304a] bg-[#0f1420] p-4">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#94a3b8]">{item.label}</div>
                <div className="mt-1.5 text-sm font-semibold text-white">{item.value}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-[#23304a] bg-[#0f1420] p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <div className="font-mono text-xs text-[#10b981] flex items-center gap-1.5">
                <CheckCircle className="h-4 w-4" /> HONEST CLAIMS &amp; FIPS 140-3 DISCLOSURE
              </div>
              <p className="text-sm text-[#94a3b8]">
                KHEPRA inherits the Go FIPS 140-3 Cryptographic Module (module <code className="text-white">v1.26.0</code> in process under CAVP <code className="text-white">A8028</code>; CMVP certificate not yet issued).
                Signing keys use permissioned filesystem storage (<code className="text-white">0600</code>); HSM/KMS integration is on the roadmap.
              </p>
            </div>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 rounded-md bg-[#d4a934] px-5 py-3 text-sm font-semibold text-[#080c14] hover:bg-[#e0b846] transition-colors"
            >
              Schedule 15-Min Briefing <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mx-auto max-w-6xl px-6 py-10 text-xs text-[#94a3b8] flex flex-col md:flex-row justify-between gap-4">
        <div>
          <strong className="text-white">SecRed Knowledge Inc. (d/b/a NouchiX)</strong> · 169 Madison Ave Ste 2965, New York, NY 10016 · EIN 99-0529252 · UEI 24M6XQCZLYM7
        </div>
        <div>
          SecRed Knowledge Inc. / NouchiX is not a C3PAO and does not issue CMMC certifications or audit-outcome guarantees.
        </div>
      </footer>
    </div>
  )
}
