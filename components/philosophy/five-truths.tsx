"use client"

import { ScrollReveal } from "@/components/scroll-reveal"

const truths = [
  {
    number: "I",
    title: "Markets reward discipline",
    description:
      "The disciplined investor who follows process consistently will outperform the brilliant investor who acts on impulse. Talent without discipline is wasted potential.",
  },
  {
    number: "II",
    title: "Noise destroys clarity",
    description:
      "Most market information is noise—random fluctuations masquerading as signal. The ability to ignore irrelevance is as important as the ability to identify relevance.",
  },
  {
    number: "III",
    title: "Patience compounds",
    description:
      "Time is the ultimate edge. Those willing to wait for the right opportunity, to let positions develop, to resist the urge to act—they inherit what the impatient abandon.",
  },
  {
    number: "IV",
    title: "Depth reveals opportunity",
    description:
      "Surface-level analysis yields surface-level results. True edge comes from understanding markets more deeply than others—the work most are unwilling to do.",
  },
  {
    number: "V",
    title: "Precision determines outcome",
    description:
      "In quantitative research, small improvements compound into large advantages. Precision in data, modeling, and execution separates the excellent from the adequate.",
  },
]

export function FiveTruths() {
  return (
    <section className="py-32 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <ScrollReveal>
          <div className="text-center mb-20">
            <p className="text-[#D9A441] text-xs font-light tracking-[0.3em] uppercase mb-4">Core Beliefs</p>
            <h2 className="text-3xl md:text-4xl font-extralight text-[#E0E0E0] tracking-wide">
              The Five Truths of Young Turtle
            </h2>
          </div>
        </ScrollReveal>

        <div className="space-y-16 max-w-4xl mx-auto">
          {truths.map((truth, index) => (
            <ScrollReveal key={index} delay={index * 150}>
              <div className="group relative">
                {/* Large roman numeral background */}
                <div className="absolute -left-4 lg:-left-16 top-0 text-[120px] lg:text-[180px] font-extralight text-[#222222] leading-none select-none pointer-events-none">
                  {truth.number}
                </div>

                {/* Content */}
                <div className="relative pl-0 lg:pl-24">
                  <div className="flex items-start gap-6">
                    <div className="hidden lg:block w-12 h-px bg-[#D9A441] mt-4 flex-shrink-0" />
                    <div>
                      <span className="text-[#D9A441] text-xs font-light tracking-[0.2em] mb-3 block lg:hidden">
                        {truth.number}
                      </span>
                      <h3 className="text-2xl md:text-3xl font-extralight text-[#E0E0E0] mb-4">{truth.title}</h3>
                      <p className="text-[#888888] font-light leading-relaxed text-lg">{truth.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
