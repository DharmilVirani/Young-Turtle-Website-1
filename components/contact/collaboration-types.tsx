"use client"

import { ScrollReveal } from "@/components/scroll-reveal"

const collaborations = [
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1">
        <rect x="4" y="4" width="24" height="24" rx="2" />
        <path d="M4 12h24M12 4v24" />
      </svg>
    ),
    title: "Institutional Research",
    description: "Custom research engagements tailored to institutional requirements and mandates.",
  },
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="16" cy="10" r="6" />
        <circle cx="8" cy="24" r="4" />
        <circle cx="24" cy="24" r="4" />
        <path d="M16 16v4M12 22l-2-2M20 22l2-2" />
      </svg>
    ),
    title: "Strategy Discussion",
    description: "Exploratory conversations about quantitative approaches and market perspectives.",
  },
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M8 28V16M16 28V8M24 28V20" strokeLinecap="round" />
        <circle cx="8" cy="12" r="2" />
        <circle cx="16" cy="4" r="2" />
        <circle cx="24" cy="16" r="2" />
      </svg>
    ),
    title: "Model Review",
    description: "Technical evaluation and validation of quantitative models and methodologies.",
  },
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M16 4L28 12v8L16 28L4 20v-8L16 4z" />
        <path d="M16 12v8M12 16h8" />
      </svg>
    ),
    title: "Quant Partnerships",
    description: "Long-term collaborative relationships with aligned quantitative firms and researchers.",
  },
]

export function CollaborationTypes() {
  return (
    <section className="py-24 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-[#D9A441] text-xs font-light tracking-[0.3em] uppercase mb-4">How We Work</p>
            <h2 className="text-3xl md:text-4xl font-extralight text-[#E0E0E0] tracking-wide">Collaboration Types</h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {collaborations.map((collab, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <div className="group p-8 border border-[#333333]/50 bg-[#222222]/20 hover:border-[#D9A441]/30 transition-all duration-500 h-full text-center">
                <div className="text-[#D9A441] mb-6 opacity-60 group-hover:opacity-100 transition-opacity duration-300 flex justify-center">
                  {collab.icon}
                </div>

                <h3 className="text-lg font-light text-[#E0E0E0] mb-4">{collab.title}</h3>

                <p className="text-[#888888] text-sm font-light leading-relaxed">{collab.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
