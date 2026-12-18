'use client'

import { useState } from 'react'
import { ArrowRight, Phone, CheckCircle2 } from 'lucide-react'

export function QuickEnquiryForm({
  defaultTopic = 'Stop Rogue AI Agents (KTOS-MCP)',
  heading = 'Request a 15-Minute Briefing',
}: {
  defaultTopic?: string
  heading?: string
}) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [org, setOrg] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="rounded-xl border border-[#23304a] bg-[#0f1420] p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-widest text-[#d4a934]">
            Direct Line &amp; Fast Enquiry
          </div>
          <h3 className="text-lg font-bold text-white mt-0.5">{heading}</h3>
        </div>
        <a
          href="tel:+12676561505"
          className="inline-flex items-center gap-1.5 rounded-md border border-[#23304a] bg-[#080c14] px-3 py-1.5 font-mono text-xs text-white hover:border-[#d4a934]"
        >
          <Phone className="h-3.5 w-3.5 text-[#d4a934]" /> +1-267-656-1505
        </a>
      </div>

      {submitted ? (
        <div className="rounded-lg border border-[#10b981]/40 bg-[#10b981]/10 p-4 text-sm space-y-2">
          <div className="flex items-center gap-2 font-semibold text-[#10b981]">
            <CheckCircle2 className="h-4 w-4" /> Enquiry Logged for {name || email}
          </div>
          <p className="text-xs text-[#94a3b8]">
            Topic: <strong className="text-white">{defaultTopic}</strong>. Lock in your slot on Calendly or call{' '}
            <a href="tel:+12676561505" className="text-[#00d4ff] underline">+1-267-656-1505</a>.
          </p>
          <a
            href="https://calendly.com/cybersouhimbou"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#d4a934] px-4 py-2 text-xs font-semibold text-[#080c14]"
          >
            Pick Time on Calendly <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid sm:grid-cols-3 gap-3">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="rounded-md border border-[#23304a] bg-[#080c14] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748b] focus:outline-none focus:border-[#00d4ff]"
          />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Work email"
            className="rounded-md border border-[#23304a] bg-[#080c14] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748b] focus:outline-none focus:border-[#00d4ff]"
          />
          <input
            type="text"
            value={org}
            onChange={(e) => setOrg(e.target.value)}
            placeholder="Company / Agency (optional)"
            className="rounded-md border border-[#23304a] bg-[#080c14] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748b] focus:outline-none focus:border-[#00d4ff]"
          />
          <div className="sm:col-span-3 flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="text-[11px] font-mono text-[#94a3b8]">
              Offer: {defaultTopic} · Response &lt; 1 business day
            </span>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-md bg-[#d4a934] px-5 py-2.5 text-sm font-semibold text-[#080c14] hover:bg-[#e0b846]"
            >
              Request Briefing <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
