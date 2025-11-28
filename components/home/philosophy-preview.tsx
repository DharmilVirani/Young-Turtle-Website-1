"use client"

import Link from "next/link"
import { ScrollReveal } from "@/components/scroll-reveal"

const philosophyPoints = [
  { number: "01", title: "Discipline", text: "The foundation of every decision" },
  { number: "02", title: "Patience", text: "Time is the ultimate edge" },
  { number: "03", title: "Precision", text: "Every parameter matters" },
]

export function PhilosophyPreview() {
  return (
    <section className="py-32 bg-[#1A1A1A] border-t border-[#333333]/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <ScrollReveal>
          <div className="text-center mb-20">
            <p className="text-[#D9A441] text-xs font-light tracking-[0.3em] uppercase mb-4">Guiding Principles</p>
            <h2 className="text-3xl md:text-4xl font-extralight text-[#E0E0E0] tracking-wide mb-6">Our Philosophy</h2>
            <p className="text-[#888888] text-sm font-light max-w-xl mx-auto leading-relaxed">
              Three pillars guide every research decision, every model we build, and every position we take.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 mb-16">
          {philosophyPoints.map((point, index) => (
            <ScrollReveal key={index} delay={index * 150}>
              <div className="group p-8 lg:p-10 border border-[#333333]/50 hover:border-[#D9A441]/30 transition-all duration-500 bg-[#222222]/30">
                <span className="text-[#D9A441] text-xs font-light tracking-[0.2em]">{point.number}</span>
                <h3 className="text-2xl font-light text-[#E0E0E0] mt-6 mb-4">{point.title}</h3>
                <p className="text-[#888888] text-sm font-light leading-relaxed">{point.text}</p>
                <div className="mt-8 w-0 h-px bg-[#D9A441] group-hover:w-16 transition-all duration-500" />
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={300}>
          <div className="text-center">
            <Link
              href="/philosophy"
              className="inline-flex items-center gap-3 text-[#888888] text-sm font-light tracking-[0.15em] uppercase hover:text-[#E0E0E0] transition-colors duration-300 group"
            >
              Explore Our Philosophy
              <svg
                className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
