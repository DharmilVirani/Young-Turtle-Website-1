"use client"

import type React from "react"

import { useState } from "react"
import { ScrollReveal } from "@/components/scroll-reveal"

export function SubscribeSection() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setEmail("")
  }

  return (
    <section className="py-32 bg-[#1A1A1A]">
      <div className="max-w-2xl mx-auto px-6 lg:px-12 text-center">
        <ScrollReveal>
          <div className="p-12 border border-[#333333]/50 bg-[#222222]/20">
            <p className="text-[#D9A441] text-xs font-light tracking-[0.3em] uppercase mb-4">Stay Informed</p>
            <h2 className="text-2xl md:text-3xl font-extralight text-[#E0E0E0] tracking-wide mb-4">Research Updates</h2>
            <p className="text-[#888888] text-sm font-light mb-8">
              Receive quarterly research summaries and selected insights.
              <br />
              No noise. Only signal.
            </p>

            {submitted ? (
              <div className="py-4">
                <p className="text-[#D9A441] text-sm font-light">Thank you. You will hear from us soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="flex-1 px-4 py-3 bg-[#1A1A1A] border border-[#333333] text-[#E0E0E0] text-sm font-light placeholder:text-[#666666] focus:outline-none focus:border-[#D9A441]/50 transition-colors duration-300"
                />
                <button
                  type="submit"
                  className="px-6 py-3 border border-[#D9A441]/50 text-[#E0E0E0] text-sm font-light tracking-[0.15em] uppercase hover:bg-[#D9A441]/10 hover:border-[#D9A441] transition-all duration-300"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
