"use client"

import { ScrollReveal } from "@/components/scroll-reveal"

const pillars = [
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="16" cy="16" r="12" />
        <path d="M16 4v24M4 16h24" />
      </svg>
    ),
    title: "Data Quality",
    description:
      "Clean, validated datasets form the foundation. Garbage in, garbage out—we ensure purity at the source.",
  },
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M4 28L14 18L20 24L28 8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Signal Isolation",
    description: "Markets are noisy. Our proprietary methods separate meaningful signals from random fluctuations.",
  },
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1">
        <rect x="4" y="4" width="24" height="24" rx="2" />
        <path d="M4 12h24M12 4v24" />
      </svg>
    ),
    title: "Model Robustness",
    description: "Every model is stress-tested across regimes. What works in calm must work in chaos.",
  },
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M16 4L28 12v8L16 28L4 20v-8L16 4z" />
      </svg>
    ),
    title: "Risk Framework",
    description: "Position sizing and risk management are not afterthoughts—they are core to every strategy.",
  },
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="16" cy="16" r="6" />
        <path d="M16 4v4M16 24v4M4 16h4M24 16h4" />
      </svg>
    ),
    title: "Execution Precision",
    description: "Slippage and timing can erode alpha. Our execution protocols minimize market impact.",
  },
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M8 28V16M16 28V8M24 28V20" strokeLinecap="round" />
      </svg>
    ),
    title: "Continuous Refinement",
    description: "Research never stops. Markets evolve, and so must our models. We iterate relentlessly.",
  },
]

export function ResearchPillars() {
  return (
    <section className="py-32 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <ScrollReveal>
          <div className="text-center mb-20">
            <p className="text-[#D9A441] text-xs font-light tracking-[0.3em] uppercase mb-4">Foundations</p>
            <h2 className="text-3xl md:text-4xl font-extralight text-[#E0E0E0] tracking-wide">Research Pillars</h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <div className="group relative p-8 bg-[#222222]/30 border border-[#333333]/50 hover:border-[#D9A441]/30 transition-all duration-500 h-full">
                {/* Hover border animation */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute top-0 left-0 w-0 h-px bg-[#D9A441] group-hover:w-full transition-all duration-500" />
                  <div className="absolute top-0 right-0 w-px h-0 bg-[#D9A441] group-hover:h-full transition-all duration-500 delay-100" />
                </div>

                <div className="text-[#D9A441] mb-6 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                  {pillar.icon}
                </div>

                <h3 className="text-xl font-light text-[#E0E0E0] mb-4">{pillar.title}</h3>

                <p className="text-[#888888] text-sm font-light leading-relaxed">{pillar.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
