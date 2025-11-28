"use client"

import { ScrollReveal } from "@/components/scroll-reveal"

const values = [
  { icon: "◇", title: "Intellectual Honesty", description: "We admit when we are wrong. Fast." },
  { icon: "△", title: "Continuous Learning", description: "Markets evolve. So must we." },
  { icon: "○", title: "Collaborative Rigor", description: "Ideas are challenged, not people." },
  { icon: "□", title: "Long-Term Thinking", description: "We optimize for decades, not quarters." },
]

export function TeamValues() {
  return (
    <section className="py-32 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-[#D9A441] text-xs font-light tracking-[0.3em] uppercase mb-4">Team Culture</p>
            <h2 className="text-3xl md:text-4xl font-extralight text-[#E0E0E0] tracking-wide">What We Value</h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <div className="group p-8 bg-[#222222]/30 border border-[#333333]/50 hover:border-[#D9A441]/30 transition-all duration-500 h-full">
                <span className="text-2xl text-[#D9A441] opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                  {value.icon}
                </span>
                <h3 className="text-lg font-light text-[#E0E0E0] mt-6 mb-3">{value.title}</h3>
                <p className="text-[#888888] text-sm font-light">{value.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
