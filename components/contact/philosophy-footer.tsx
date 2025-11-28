"use client"

import { ScrollReveal } from "@/components/scroll-reveal"

export function PhilosophyFooter() {
  return (
    <section className="py-24 bg-[#1A1A1A] border-t border-[#333333]/30">
      <div className="max-w-3xl mx-auto px-6 lg:px-12 text-center">
        <ScrollReveal>
          {/* Mountain icon */}
          <div className="mb-8">
            <svg className="w-12 h-12 mx-auto text-[#D9A441] opacity-40" viewBox="0 0 64 64" fill="none">
              <path d="M32 8L56 56H8L32 8Z" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>

          <blockquote className="text-xl md:text-2xl font-extralight text-[#E0E0E0] italic mb-8 leading-relaxed">
            "Great conversations begin with discipline."
          </blockquote>

          <p className="text-[#888888] text-sm font-light">We respond to all inquiries within 48 hours.</p>
        </ScrollReveal>
      </div>
    </section>
  )
}
