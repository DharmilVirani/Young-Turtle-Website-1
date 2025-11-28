"use client"

import { ScrollReveal } from "@/components/scroll-reveal"
import Link from "next/link"

export function PhilosophyClosing() {
  return (
    <section className="py-32 bg-[#1A1A1A]">
      <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
        <ScrollReveal>
          {/* Mountain icon */}
          <div className="mb-12">
            <svg className="w-16 h-16 mx-auto text-[#D9A441] opacity-60" viewBox="0 0 64 64" fill="none">
              <path d="M32 8L56 56H8L32 8Z" stroke="currentColor" strokeWidth="1" />
              <path d="M32 8L40 24L48 40" stroke="currentColor" strokeWidth="0.5" opacity="0.5" />
            </svg>
          </div>

          <p className="text-[#888888] text-lg font-light leading-relaxed mb-8">
            If these principles resonate with your approach to capital allocation, we would welcome a conversation.
          </p>

          <Link
            href="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 border border-[#D9A441]/50 text-[#E0E0E0] text-sm font-light tracking-[0.15em] uppercase hover:bg-[#D9A441]/10 hover:border-[#D9A441] transition-all duration-500 group"
          >
            Begin the Conversation
            <svg
              className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </ScrollReveal>
      </div>
    </section>
  )
}
