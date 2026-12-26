'use client'

import Link from 'next/link'
import {
  ArrowRight, ExternalLink, Award, Shield, Lock, Zap,
  CheckCircle, Calendar, AlertTriangle, FileCheck, Terminal, Cpu
} from 'lucide-react'
import { ControlPlane3D } from '@/components/ControlPlane3D'
import { LiveProofSimulator } from '@/components/LiveProofSimulator'
import { QuickEnquiryForm } from '@/components/QuickEnquiryForm'

const CALENDLY_URL = 'https://calendly.com/cybersouhimbou'
const PRO_STRIPE_URL = 'https://buy.stripe.com/cNi4gz2bM4oWe3FafF9ws07'

const PAIN_POINTS = [
  {
    stat: '$4.6M – $9.0M',
    title: 'False Claims Act (FCA) Liability on SPRS Scores',
    body: 'Public DOJ settlements (MORSE Corp $4.6M, Aerojet Rocketdyne $9M) prove that signing a PIEE SPRS self-attestation from last year’s spreadsheet creates existential legal exposure.',
    fix: 'KHEPRA replaces static screenshots with FIPS 204 ML-DSA-87 signed machine evidence.',
  },
  {
    stat: '83% Delayed',
    title: '2,000+ Person-Hours/Yr Lost to Manual Evidence',
    body: 'In RegScale’s 2026 CCM survey (>1,000-employee orgs), 83% report manual compliance delays and 58% burn over 2,000 person-hours annually chasing audit artifacts.',
    fix: 'Continuous 14-OS DISA STIG & CMMC L2 probes export directly to OSCAL 1.2.3 & eMASS.',
  },
  {
    stat: 'H.R. 10362',
    title: 'Shadow MCP & Rogue AI Agent Sprawl',
    body: 'Engineers already connect Claude Code, Cursor, and OpenClaw to production data over MCP. NSA CSI U/OO/6030316-26 warns against tool poisoning and unauthenticated scopes.',
    fix: 'KTOS-MCP enforces fail-closed @gate(human) approvals and lmgate mid-stream revocation.',
  },
]

const STIGVIEWER_CASES = [
  {
    tag: 'CASE STUDY 01 · REST API v1 INTEGRATION',
    title: 'STIGViewer REST API v1 Multi-OS Verification',
    status: 'Functional Integration Study · Pending Partner Publication Approval',
    summary:
      'Integration-tested the STIGViewer REST API v1 against live DISA benchmarks (RHEL 9 V2R9, RHEL 10 V1R2, Windows Server 2022 V2R9). Surfaced a Cloudflare edge-loopback 403 defect causing false plan refusals, which the STIGViewer team resolved.',
    outcomes: [
      'Validated RHEL 9, RHEL 10, and Win2022 benchmark ingestion',
      'Identified and verified fix for edge-loopback 403 false plan refusals',
      'Anchored official CKLB + JSON-LD air-gap transfer bundle workflow',
    ],
  },
  {
    tag: 'CASE STUDY 02 · MCP SERVER BETA EVALUATION',
    title: 'STIGViewer MCP Server Beta Protocol Audit',
    status: 'Functional Protocol Study · Pending Partner Publication Approval',
    summary:
      'Evaluated the STIGViewer MCP server beta prior to broader partner rollout. Enumerated 11 exposed MCP tools via tools/list and exercised 5 live endpoints (catalogs, search, changes, findings) to validate schema contracts and error handling.',
    outcomes: [
      'Enumerated 11 MCP tools; exercised 5 live compliance endpoints',
      'Verified real-time catalog, search, change-delta, and finding payloads',
      'Listed as Featured Partner (SECRED KNOWLEDGE INC.) on stigviewer.com/partners',
    ],
  },
]

const PRODUCT_DOORS = [
  {
    badge: '01 · MCP SAAS CONTROL PLANE',
    domain: 'souhimbou.ai',
    title: 'KTOS-MCP & Agentic SOC',
    price: '$0 Community · $19/mo Pro · $499/mo Platform',
    desc: '120 verified MCP tools behind fail-closed runtime gates, lmgate agent containment, and offline-verifiable ML-DSA-87 flight records.',
    primaryCta: 'Launch KTOS-MCP SaaS',
    primaryHref: 'https://www.souhimbou.ai',
    secondaryCta: 'Upgrade Pro ($19/mo)',
    secondaryHref: PRO_STRIPE_URL,
  },
  {
    badge: '02 · SOVEREIGN DIB STUDIO',
    domain: 'adinkhepra.com',
    title: 'KHEPRA Sovereign Defense Visual Studio',
    price: 'Community MSI & Air-Gap Bundles',
    desc: '14-OS DISA STIG checks (19,943 relational mappings), bilateral APDL remediation, Windows MSI, Linux nFPMs, and signed OpenControls CKLB bundles.',
    primaryCta: 'Open Sovereign Studio',
    primaryHref: 'https://adinkhepra.com',
    secondaryCta: 'Book SPRS Walkthrough',
    secondaryHref: CALENDLY_URL,
  },
  {
    badge: '03 · OPEN STANDARD & MBSE',
    domain: 'mcpml.dev',
    title: 'MCP-ML Specification (SysML v2)',
    price: 'Open Specification v0.2 · SWEBOK v4.0a',
    desc: 'Git-native SysML v2 profile mirrored to MCP 2026-07-28. Compiles deterministic gate rules into APDL controls, OSCAL 1.2.3, and ML-DSA-87 DAGs.',
    primaryCta: 'Explore 2D/3D Spec',
    primaryHref: 'https://mcpml.dev',
    secondaryCta: 'Read SDSS Whitepaper',
    secondaryHref: 'https://mcpml.dev/whitepaper.html',
  },
]

const PRICING_SUMMARY = [
  { tier: 'Community', price: '$0', desc: '14 open-core PQC & flight tools (pqc-khepra-mcp)', href: 'https://www.souhimbou.ai/pricing', cta: 'Deploy Free' },
  { tier: 'Pro', price: '$19/mo', desc: 'Shadow AI scan, Godfather risk report, SBOM, FIM', href: PRO_STRIPE_URL, cta: 'Checkout Pro', highlight: true },
  { tier: 'Platform', price: '$499/mo', desc: 'All 120 KTOS-MCP tools, 14-OS STIG, lmgate', href: CALENDLY_URL, cta: 'Book Onboarding' },
  { tier: 'Enterprise', price: '$2,999/mo', desc: 'Multi-enclave Fleet C2 + OSCAL 1.2.3 + SLA', href: CALENDLY_URL, cta: 'Book Briefing' },
  { tier: 'Sovereign', price: 'Custom', desc: 'Disconnected SCIF (-tags airgap) + CKLB bundles', href: CALENDLY_URL, cta: 'Request PO' },
]

export default function NouchiXCorporatePage() {
  return (
    <div className="min-h-screen bg-[#080c14] text-[#f4f6fa] font-sans selection:bg-[#d4a934]/30">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#23304a] bg-[#080c14]/95 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 font-mono text-sm font-semibold tracking-wider">
            <img src="/secred-seal.png" alt="SecRed Knowledge Seal" className="h-8 w-8 rounded-full border border-[#d4a934]/50 object-cover" />
            <span>NOUCHIX</span>
            <span className="text-[#94a3b8] font-normal hidden sm:inline">// SecRed Knowledge Inc.</span>
          </Link>

          <nav className="flex flex-wrap items-center gap-5 text-sm text-[#94a3b8]">
            <a href="#pain-points" className="hover:text-white transition-colors">Why NouchiX</a>
            <a href="#stigviewer-proof" className="hover:text-[#00d4ff] transition-colors">STIGViewer Proof</a>
            <Link href="/team" className="hover:text-white transition-colors">Founder &amp; Team</Link>
            <a href="https://www.souhimbou.ai" className="hover:text-[#00d4ff] transition-colors">KTOS-MCP SaaS</a>
            <a href="https://adinkhepra.com" className="hover:text-[#d4a934] transition-colors">KHEPRA Sovereign Defense Visual Studio</a>
            <a href="https://mcpml.dev" className="hover:text-[#10b981] transition-colors">MCP-ML</a>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#d4a934] px-3.5 py-2 text-xs font-semibold text-[#080c14] hover:bg-[#e0b846] transition-colors"
            >
              Book 15-Min Audit <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6">
        {/* HERO */}
        <section className="py-14 md:py-20 border-b border-[#23304a]">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00d4ff]/40 bg-[#0f1420] px-3.5 py-1.5 font-mono text-xs text-[#00d4ff]">
            <Award className="h-3.5 w-3.5" />
            PRIMARY OFFER: STOPPING ROGUE AI AGENTS · FEATURED STIGVIEWER PARTNER · SDVOSB-ELIGIBLE
          </div>

          <h1 className="mt-6 text-4xl md:text-6xl font-bold tracking-tight leading-[1.04] max-w-5xl">
            Stop Rogue AI Agents{' '}
            <span className="text-[#00d4ff]">Before They Touch Production</span>.
          </h1>

          <p className="mt-5 max-w-3xl text-lg text-[#94a3b8] leading-relaxed">
            Your engineers already connect Claude Code, Cursor, and OpenClaw to internal tools over MCP.
            If the organization behind <strong className="text-white">STIGViewer.com</strong> trusted SecRed Knowledge Inc.
            (d/b/a <strong className="text-white">NouchiX</strong>) to integration-test their API and MCP Server beta,
            you can trust our <strong className="text-white">120-tool KTOS-MCP kernel</strong> and{' '}
            <strong className="text-[#10b981]">FIPS 204 ML-DSA-87 DAG</strong> to enforce fail-closed{' '}
            <code className="text-white">@gate(human)</code> approvals offline.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#00d4ff] px-6 py-3.5 text-sm font-semibold text-[#080c14] hover:opacity-90 transition-opacity"
            >
              <Calendar className="h-4 w-4" /> Claim Free 15-Min Shadow MCP Audit
            </a>
            <a
              href="tel:+12676561505"
              className="font-mono text-sm text-[#e2e8f0] hover:text-[#d4a934] transition-colors"
            >
              Call +1-267-656-1505
            </a>
            <Link
              href="/cmmc-readiness"
              className="text-sm text-[#d4a934] hover:underline"
            >
              Need CMMC Readiness / SPRS Proof? -&gt;
            </Link>
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-4 max-w-4xl">
            <a
              href="https://www.souhimbou.ai/sandbox"
              className="group rounded-xl border border-[#00d4ff]/40 bg-[#0f1420] p-5 hover:border-[#00d4ff] transition-colors"
            >
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#00d4ff]">
                Track 01 · AI-Agent &amp; DevSecOps Teams
              </div>
              <div className="mt-1.5 text-lg font-bold text-white group-hover:text-[#00d4ff] transition-colors">
                Agentic SOC &amp; Live MCP Sandbox →
              </div>
              <p className="mt-1.5 text-xs text-[#94a3b8] leading-relaxed">
                Block prompt injections with SEKHEM WAF and seal every tool call into an offline-verifiable ML-DSA-87 DAG. Test zero-signup in 60 seconds.
              </p>
            </a>
            <a
              href="https://adinkhepra.com"
              className="group rounded-xl border border-[#d4a934]/40 bg-[#0f1420] p-5 hover:border-[#d4a934] transition-colors"
            >
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#d4a934]">
                Track 02 · Defense / CMMC / DIB CISOs
              </div>
              <div className="mt-1.5 text-lg font-bold text-white group-hover:text-[#d4a934] transition-colors">
                CMMC &amp; DISA STIG Fleet Hub →
              </div>
              <p className="mt-1.5 text-xs text-[#94a3b8] leading-relaxed">
                Sovereign TLS hub (CA SHA-256 pinning, kphr_enl_ bootstrap tokens, ML-DSA-87 HITL) with 19,943 DISA STIG mappings (14,099 CMMC L2) &amp; OSCAL 1.2.3.
              </p>
            </a>
          </div>

          <div className="mt-10">
            <QuickEnquiryForm
              defaultTopic="Stop Rogue AI Agents (KTOS-MCP Audit)"
              heading="Request a 15-Minute Shadow MCP & Agent Risk Audit"
            />
          </div>

          {/* Native Interactive 3D Control Plane (Zero external iframe blocking) */}
          <ControlPlane3D />

          {/* Annotated Enterprise Control-Plane Architecture Diagram */}
          <div className="mt-8 rounded-xl border border-[#23304a] bg-[#0f1420] overflow-hidden shadow-xl">
            <img src="/mcpml-control-plane-enterprise.png" alt="MCP-ML & KTOS-MCP Sovereign Control Plane Architecture" className="w-full h-auto block" />
            <div className="px-4 py-2.5 border-t border-[#23304a] flex flex-wrap justify-between font-mono text-[11px] text-[#94a3b8]">
              <span>ENTERPRISE ARCHITECTURE // [01] AGENT HOST -&gt; [02] @gate(human) -&gt; [03] APDL/OSCAL 1.2.3 -&gt; [04] ML-DSA-87 DAG</span>
              <a href="https://mcpml.dev" className="text-[#00d4ff] hover:underline">Read SDSS Spec -&gt;</a>
            </div>
          </div>

          {/* Interactive Live Proof Simulator + Real Console Screenshot */}
          <LiveProofSimulator />
          <div className="mt-8 rounded-xl border border-[#23304a] bg-[#0f1420] overflow-hidden shadow-xl">
            <img src="/khepra-studio-console-capture.png" alt="KHEPRA Sovereign Defense Visual Studio — Live CMMC & DAG Console" className="w-full h-auto block" />
            <div className="px-4 py-2.5 border-t border-[#23304a] flex flex-wrap justify-between font-mono text-[11px] text-[#94a3b8]">
              <span>LIVE CONSOLE CAPTURE // KHEPRA SOVEREIGN DEFENSE VISUAL STUDIO (CMMC L2 + ML-DSA-87 DAG)</span>
              <a href="https://adinkhepra.com" className="text-[#d4a934] hover:underline">Open Studio -&gt;</a>
            </div>
          </div>

          {/* Stack-Wide Spline Architecture Suite */}
          <div className="mt-10 grid md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-[#23304a] bg-[#0f1420] overflow-hidden shadow-xl">
              <img src="/diag-05-four-layer-stack-spline.png" alt="DIAG-05 Four-Layer KHEPRA Protocol Reference Stack" className="w-full h-auto block" />
              <div className="px-4 py-2.5 border-t border-[#23304a] font-mono text-[11px] text-[#94a3b8]">
                DIAG-05 // FOUR-LAYER KHEPRA STACK (CHANNEL → ENGINES → PQC &amp; DAG KERNEL)
              </div>
            </div>
            <div className="rounded-xl border border-[#23304a] bg-[#0f1420] overflow-hidden shadow-xl">
              <img src="/diag-02-agentic-soc-spline.png" alt="DIAG-02 Sovereign Agentic SOC & Fail-Closed MCP Gate" className="w-full h-auto block" />
              <div className="px-4 py-2.5 border-t border-[#23304a] font-mono text-[11px] text-[#94a3b8]">
                DIAG-02 // SOVEREIGN AGENTIC SOC (LMGATE + SEKHEM WAF + KTOS-MCP + DAG)
              </div>
            </div>
            <div className="rounded-xl border border-[#23304a] bg-[#0f1420] overflow-hidden shadow-xl">
              <img src="/diag-03-cmmc-airgap-spline.png" alt="DIAG-03 Bilateral CMMC L2 / DISA STIG Air-Gap & SPRS Proof Engine" className="w-full h-auto block" />
              <div className="px-4 py-2.5 border-t border-[#23304a] font-mono text-[11px] text-[#94a3b8]">
                DIAG-03 // BILATERAL CMMC L2 &amp; STIGVIEWER AIR-GAP PROOF ENGINE
              </div>
            </div>
            <div className="rounded-xl border border-[#23304a] bg-[#0f1420] overflow-hidden shadow-xl">
              <img src="/diag-07-multi-os-fleet-spline.png" alt="DIAG-07 Multi-OS Fleet & Hub-and-Spoke Topology (14 OS)" className="w-full h-auto block" />
              <div className="px-4 py-2.5 border-t border-[#23304a] font-mono text-[11px] text-[#94a3b8]">
                DIAG-07 // MULTI-OS FLEET TOPOLOGY (WINDOWS, LINUX, FREEBSD/PFSENSE)
              </div>
            </div>
          </div>

          {/* Recorded Playwright E2E Proof: Real asaf-hub.exe + ML-DSA-87 HITL */}
          <div id="fleet-hub-e2e" className="mt-10 rounded-xl border border-[#23304a] bg-[#0f1420] p-6 space-y-5 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-widest text-[#10b981]">
                  Recorded E2E Verification · Real asaf-hub.exe · Zero Mocks
                </div>
                <h3 className="mt-1 text-xl font-bold text-white">
                  Fleet Hub Enrollment, ML-DSA-87 HITL Approval &amp; Replay-Blocked Revocation
                </h3>
              </div>
              <span className="font-mono text-[10px] px-2.5 py-1 rounded border border-[#23304a] bg-[#080c14] text-[#00d4ff]">
                CA PIN · kphr_enl_ · FIPS 204
              </span>
            </div>
            <div className="rounded-lg overflow-hidden border border-[#23304a] bg-black">
              <video
                src="/demos/fleet-hub/khepra-fleet-hub-e2e-demo.webm"
                poster="/demos/fleet-hub/03-hitl-approved-scan.png"
                controls
                muted
                loop
                playsInline
                className="w-full h-auto block"
              />
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { img: '/demos/fleet-hub/01-clean-hub-sealed.png', cap: '01 // Clean Hub Sealed (SPRS 0)' },
                { img: '/demos/fleet-hub/02-host-enrolled.png', cap: '02 // Scoped Token Enrolled · 401 Rejected' },
                { img: '/demos/fleet-hub/03-hitl-approved-scan.png', cap: '03 // ML-DSA-87 Approved · Replay 403' },
                { img: '/demos/fleet-hub/04-revoked-resealed.png', cap: '04 // Revoked & Re-Sealed (403)' },
              ].map((s) => (
                <a
                  key={s.img}
                  href={s.img}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-[#23304a] bg-[#080c14] overflow-hidden hover:border-[#00d4ff]/60 transition-colors"
                >
                  <img src={s.img} alt={s.cap} className="w-full h-auto block" />
                  <div className="px-2.5 py-2 border-t border-[#23304a] font-mono text-[10px] text-[#94a3b8]">
                    {s.cap}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* PAIN POINTS */}
        <section id="pain-points" className="py-16 border-b border-[#23304a]">
          <div className="font-mono text-xs uppercase tracking-widest text-[#ef4444]">
            01 // THE COST OF FLYING BLIND
          </div>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">
            Three Threats Turning Unverified AI &amp; Spreadsheets Into Liability
          </h2>

          <div className="mt-8 grid md:grid-cols-3 gap-5">
            {PAIN_POINTS.map((p) => (
              <div key={p.title} className="rounded-xl border border-[#23304a] bg-[#0f1420] p-6 flex flex-col justify-between">
                <div>
                  <div className="font-mono text-2xl font-bold text-[#d4a934]">{p.stat}</div>
                  <h3 className="mt-2 text-lg font-bold text-white">{p.title}</h3>
                  <p className="mt-2 text-sm text-[#94a3b8] leading-relaxed">{p.body}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#23304a] text-xs text-[#10b981] font-medium">
                  {p.fix}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* STIGVIEWER CASE STUDIES */}
        <section id="stigviewer-proof" className="py-16 border-b border-[#23304a]">
          <div className="font-mono text-xs uppercase tracking-widest text-[#00d4ff]">
            02 // PROVEN IN THE FIELD · STIGVIEWER ENGAGEMENT
          </div>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">
            Tested Against the DoD Community’s STIG Backbone
          </h2>
          <p className="mt-2 text-sm text-[#94a3b8] max-w-3xl">
            SecRed Knowledge Inc. is a live Featured Partner on <code className="text-white">stigviewer.com/partners</code>.
            Before shipping our own 120-tool MCP kernel, we integration-tested STIGViewer’s REST API v1 and MCP server beta.
          </p>

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {STIGVIEWER_CASES.map((cs) => (
              <div key={cs.title} className="rounded-xl border border-[#23304a] bg-[#0f1420] p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[#00d4ff] font-semibold">{cs.tag}</span>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#161d2f] border border-[#23304a] text-[#94a3b8]">
                    {cs.status}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white">{cs.title}</h3>
                <p className="text-sm text-[#94a3b8] leading-relaxed">{cs.summary}</p>
                <ul className="space-y-2 pt-2">
                  {cs.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-2 text-xs text-[#e2e8f0]">
                      <CheckCircle className="h-4 w-4 text-[#10b981] shrink-0 mt-0.5" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* THREE PRODUCT DOORS */}
        <section className="py-16 border-b border-[#23304a]">
          <div className="font-mono text-xs uppercase tracking-widest text-[#d4a934]">
            03 // THREE DEDICATED SURFACES · ONE CRYPTOGRAPHIC KERNEL
          </div>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">Deploy What Fits Your Mission</h2>

          <div className="mt-8 grid md:grid-cols-3 gap-5">
            {PRODUCT_DOORS.map((door) => (
              <div key={door.domain} className="rounded-xl border border-[#23304a] bg-[#0f1420] p-6 flex flex-col justify-between">
                <div>
                  <div className="font-mono text-[11px] text-[#00d4ff]">{door.badge}</div>
                  <div className="mt-2 font-mono text-xs text-[#94a3b8]">{door.domain}</div>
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

          {/* Canonical 5-Tier Pricing Strip */}
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {PRICING_SUMMARY.map((p) => (
              <div
                key={p.tier}
                className={`rounded-lg border p-4 flex flex-col justify-between ${
                  p.highlight ? 'border-[#00d4ff] bg-[#00d4ff]/5' : 'border-[#23304a] bg-[#0f1420]'
                }`}
              >
                <div>
                  <div className="font-mono text-xs text-[#94a3b8]">{p.tier}</div>
                  <div className="mt-1 text-2xl font-bold text-white">{p.price}</div>
                  <p className="mt-2 text-xs text-[#94a3b8]">{p.desc}</p>
                </div>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center justify-center gap-1 rounded bg-[#161d2f] border border-[#23304a] px-3 py-1.5 text-xs font-semibold text-white hover:border-[#d4a934]"
                >
                  {p.cta} <ArrowRight className="h-3 w-3" />
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* FOUNDER AUTHORITY + PHOTO */}
        <section className="py-16 border-b border-[#23304a]">
          <div className="grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5">
              <div className="rounded-xl overflow-hidden border border-[#23304a] bg-[#0f1420] shadow-xl">
                <img
                  src="/founder-symposium.jpg"
                  alt="Souhimbou Spencer Doh Kone — Founder & CEO, SecRed Knowledge Inc."
                  className="w-full h-[340px] object-cover object-top"
                />
                <div className="p-3 border-t border-[#23304a] font-mono text-[11px] text-[#94a3b8]">
                  Souhimbou &ldquo;Spencer&rdquo; Doh Kone · Founder &amp; CEO
                </div>
              </div>
            </div>

            <div className="md:col-span-7 space-y-4">
              <div className="font-mono text-xs uppercase tracking-widest text-[#d4a934]">
                04 // BUILT BY A CLEARED SIGNAL CORPS VETERAN
              </div>
              <h2 className="text-3xl font-bold tracking-tight">
                Engineered for Real Enclaves—Not Slideware
              </h2>
              <p className="text-sm text-[#94a3b8] leading-relaxed">
                Founded by <strong className="text-white">Souhimbou &ldquo;Spencer&rdquo; Doh Kone</strong> — U.S. Army National Guard
                Signal Corps (25S SATCOM) veteran with an active DoD Secret clearance and M.S. candidate in Digital Forensics &amp;
                Cybersecurity at the University at Albany (NSA CAE-CDE program, expected Dec 2026).
              </p>

              <div className="grid sm:grid-cols-2 gap-3 pt-2 font-mono text-xs">
                <div className="rounded border border-[#23304a] bg-[#0f1420] p-3">
                  <span className="text-[#94a3b8] block">SDVOSB STATUS</span>
                  <span className="text-white font-semibold">SDVOSB-Eligible (SBA VetCert Pending)</span>
                </div>
                <div className="rounded border border-[#23304a] bg-[#0f1420] p-3">
                  <span className="text-[#94a3b8] block">PATENT &amp; IDENTIFIERS</span>
                  <span className="text-white font-semibold">Prov. 63/942,886 · UEI 24M6XQCZLYM7</span>
                </div>
                <div className="rounded border border-[#23304a] bg-[#0f1420] p-3">
                  <span className="text-[#94a3b8] block">FIPS 140-3 POSTURE</span>
                  <span className="text-white font-semibold">Go Module v1.26.0 (CAVP A8028 In Process)</span>
                </div>
                <div className="rounded border border-[#23304a] bg-[#0f1420] p-3">
                  <span className="text-[#94a3b8] block">F6S PITCH PULSE</span>
                  <span className="text-[#10b981] font-semibold">Top 10 Finalist · Defense &amp; Security</span>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#d4a934] px-5 py-3 text-sm font-semibold text-[#080c14] hover:bg-[#e0b846]"
                >
                  Book 15-Min Founder Briefing <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-6 py-10 text-xs text-[#94a3b8] flex flex-col md:flex-row justify-between gap-4">
        <div>
          <strong className="text-white">SecRed Knowledge Inc. (d/b/a NouchiX)</strong> · 169 Madison Ave Ste 2965, New York, NY 10016 · EIN 99-0529252 · UEI 24M6XQCZLYM7
        </div>
        <div>
          Signing keys use permissioned filesystem storage (0600); HSM/KMS is on the roadmap. Not a C3PAO; no audit-outcome guarantee.
        </div>
      </footer>
    </div>
  )
}
