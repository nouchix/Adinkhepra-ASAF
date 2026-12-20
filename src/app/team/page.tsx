import Link from 'next/link'
import { ArrowRight, Award, Calendar, Phone, Shield } from 'lucide-react'
import { QuickEnquiryForm } from '@/components/QuickEnquiryForm'

export const metadata = {
  title: 'Founder & Advisory Team | SecRed Knowledge Inc. (NouchiX)',
  description:
    'Meet Founder & CEO Souhimbou "Cyber" Doh Kone and OneDay Advisor Donnie Yancey — veteran-led post-quantum AI & defense compliance.',
}

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-[#080c14] text-[#f4f6fa] px-6 py-16">
      <div className="mx-auto max-w-5xl space-y-12">
        <div className="flex items-center justify-between text-xs font-mono text-[#94a3b8]">
          <Link href="/" className="hover:text-white">&lt;- Back to NouchiX</Link>
          <a href="tel:+12676561505" className="inline-flex items-center gap-1.5 text-[#00d4ff]">
            <Phone className="h-3.5 w-3.5" /> +1-267-656-1505
          </a>
        </div>

        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a934]/40 bg-[#0f1420] px-3.5 py-1 font-mono text-xs text-[#d4a934]">
            <Shield className="h-3.5 w-3.5" /> LEADERSHIP &amp; ADVISORY
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-[1.08]">
            Built by a Combat Veteran &amp; Digital Forensics Researcher. Backed by Proven SaaS GTM Leadership.
          </h1>
          <p className="text-lg text-[#94a3b8] max-w-3xl leading-relaxed">
            SecRed Knowledge Inc. (d/b/a NouchiX) combines DoD Signal Corps operational discipline, active-clearance federal engineering, and $0-to-$15M ARR cybersecurity commercialization.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Founder */}
          <article className="rounded-2xl border border-[#23304a] bg-[#0f1420] p-7 flex flex-col gap-5">
            <div className="flex items-start gap-5">
              <img
                src="/founder-symposium.jpg"
                alt='Souhimbou "Cyber" Doh Kone — Founder & CEO'
                className="w-28 h-28 rounded-xl object-cover border border-[#d4a934]/50 shrink-0"
              />
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-[#d4a934]">Founder &amp; CEO</div>
                <h2 className="mt-1 text-2xl font-bold text-white">Souhimbou &ldquo;Cyber&rdquo; Doh Kone</h2>
                <div className="mt-1 font-mono text-xs text-[#00d4ff]">U.S. Army Signal Corps (25S) · Active Secret Clearance</div>
              </div>
            </div>
            <ul className="space-y-2.5 text-sm text-[#cbd5e1] leading-relaxed">
              <li>• Combat veteran — Operation Spartan Shield &amp; Operation Inherent Resolve; SDVOSB-eligible (SBA VetCert application pending).</li>
              <li>• Former GS-2210-11 IT Specialist, DMNA G6 / CIO.</li>
              <li>• M.S. candidate in Digital Forensics &amp; Cybersecurity, University at Albany (NSA CAE-CDE program, expected Dec 2026).</li>
              <li>• Inventor of KHEPRA Protocol — Patent Pending (U.S. Provisional App. No. 63/942,886, EFS ID: 73565085).</li>
              <li>• Featured Partner on STIGViewer.com (OpenControls) · Pitch Pulse Defense &amp; Security Top 10 Finalist.</li>
            </ul>
          </article>

          {/* Advisor */}
          <article className="rounded-2xl border border-[#23304a] bg-[#0f1420] p-7 flex flex-col gap-5">
            <div className="flex items-start gap-5">
              <img
                src="/donnie-yancey.jpg.png"
                alt="Donnie Yancey — OneDay Advisor"
                className="w-28 h-28 rounded-xl object-cover border border-[#00d4ff]/50 shrink-0"
              />
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-[#00d4ff]">OneDay Advisor</div>
                <h2 className="mt-1 text-2xl font-bold text-white">Donnie Yancey</h2>
                <div className="mt-1 font-mono text-xs text-[#d4a934]">President | COO | CRO · GTM &amp; Operations</div>
              </div>
            </div>
            <ul className="space-y-2.5 text-sm text-[#cbd5e1] leading-relaxed">
              <li>• Built $0 to $15M ARR in 3 years in B2B AI, SaaS, Data/DaaS, and Cybersecurity.</li>
              <li>• Executive operator across GTM strategy, enterprise sales motion, revenue operations, and AI-enabled growth.</li>
              <li>• UNC Kenan-Flagler Business School · San Diego Metropolitan Area.</li>
              <li>• Advising NouchiX through OneDay MBA on buyer-first messaging, conversion funnels, and partner-led GTM.</li>
            </ul>
          </article>
        </div>

        <div className="rounded-2xl border border-[#23304a] bg-[#0b1220] p-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="font-mono text-xs text-[#10b981] uppercase tracking-widest">Direct Executive Access</div>
            <h3 className="mt-1 text-xl font-bold text-white">Walk through KTOS-MCP or CMMC SPRS Proof with the Founder</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://calendly.com/cybersouhimbou"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#00d4ff] px-5 py-3 text-sm font-semibold text-[#080c14] hover:opacity-90"
            >
              <Calendar className="h-4 w-4" /> Book 15-Min Briefing <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/stop-rogue-ai"
              className="inline-flex items-center gap-2 rounded-md border border-[#23304a] px-5 py-3 text-sm font-medium text-white hover:border-[#00d4ff]"
            >
              <Award className="h-4 w-4 text-[#d4a934]" /> Stop Rogue AI Offer
            </Link>
          </div>
        </div>

        <QuickEnquiryForm
          defaultTopic="Executive / Partnership Briefing"
          heading="Message SecRed Knowledge Inc. Leadership"
        />
      </div>
    </div>
  )
}
