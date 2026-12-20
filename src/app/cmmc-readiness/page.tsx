import Link from 'next/link'
import { ArrowRight, Phone, ShieldCheck, CheckCircle } from 'lucide-react'
import { QuickEnquiryForm } from '@/components/QuickEnquiryForm'

export const metadata = {
  title: 'CMMC Readiness & Signed SPRS Proof | NouchiX',
  description:
    'Defend your PIEE SPRS score with 14-OS DISA STIG probes, 19,943 relational mappings, OSCAL 1.2.3 exports, and FIPS 204 ML-DSA-87 signed evidence.',
}

export default function CmmcReadinessPage() {
  return (
    <div className="min-h-screen bg-[#080c14] text-[#f4f6fa] px-6 py-16">
      <div className="mx-auto max-w-4xl space-y-10">
        <div className="flex items-center justify-between text-xs font-mono text-[#94a3b8]">
          <Link href="/" className="hover:text-white">&lt;- Back to NouchiX</Link>
          <a href="tel:+12676561505" className="inline-flex items-center gap-1.5 text-[#d4a934]">
            <Phone className="h-3.5 w-3.5" /> +1-267-656-1505
          </a>
        </div>

        <div className="space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a934]/40 bg-[#0f1420] px-3.5 py-1 font-mono text-xs text-[#d4a934]">
            <ShieldCheck className="h-3.5 w-3.5" /> SECONDARY OFFER · CMMC 2.0 READINESS &amp; SPRS PROOF
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-[1.06]">
            Defend Your SPRS Score With Signed Machine Proof—Not Last Year’s Spreadsheet.
          </h1>
          <p className="text-lg text-[#94a3b8] leading-relaxed">
            Public DOJ False Claims Act settlements (MORSE Corp $4.6M, Aerojet Rocketdyne $9M) show the cost of
            unverified SPRS attestations. Run 14-OS DISA STIG checks mapped across 19,943 STIG-to-CCI rows (14,099 with CMMC practices) and export
            OSCAL 1.2.3 + eMASS evidence packages sealed with ML-DSA-87.
          </p>
          <div className="pt-2">
            <a
              href="https://calendly.com/cybersouhimbou"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#d4a934] px-6 py-3.5 text-sm font-semibold text-[#080c14] hover:bg-[#e0b846]"
            >
              Book 15-Min SPRS Proof Walkthrough <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          {[
            '19,943 DISA STIG / CCI / NIST SP 800-171 mappings',
            'Signed OpenControls CKLB + JSON-LD air-gap bundles',
            'Not a C3PAO · produces C3PAO-ready machine evidence',
          ].map((item) => (
            <div key={item} className="rounded-lg border border-[#23304a] bg-[#0f1420] p-4 flex items-start gap-2.5 text-sm text-[#cbd5e1]">
              <CheckCircle className="h-4 w-4 text-[#10b981] shrink-0 mt-0.5" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-[#23304a] bg-[#0f1420] overflow-hidden shadow-xl">
          <img
            src="/diag-03-cmmc-airgap-spline.png"
            alt="DIAG-03 Bilateral CMMC L2 / DISA STIG Air-Gap & SPRS Proof Engine"
            className="w-full h-auto block"
          />
          <div className="px-4 py-2.5 border-t border-[#23304a] font-mono text-[11px] text-[#94a3b8]">
            DIAG-03 // [01] STIGVIEWER CKLB -&gt; [02] AIR-GAP FLEET -&gt; [03] APDL + HITL -&gt; [04] SPRS / EMASS BINDER
          </div>
        </div>

        <QuickEnquiryForm
          defaultTopic="CMMC Readiness & SPRS Proof"
          heading="Request a 15-Min CMMC Readiness & SPRS Walkthrough"
        />
      </div>
    </div>
  )
}
