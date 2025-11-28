"use client"

import { ScrollReveal } from "@/components/scroll-reveal"

const milestones = [
  {
    year: "2012",
    title: "Founded",
    description: "Young Turtle established with a singular focus: disciplined research.",
  },
  {
    year: "2014",
    title: "First Market Model",
    description: "Our inaugural quantitative model goes live after 18 months of testing.",
  },
  {
    year: "2016",
    title: "Research Breakthrough",
    description: "Proprietary signal isolation methodology developed and validated.",
  },
  {
    year: "2018",
    title: "First Institutional Client",
    description: "Major institutional partnership begins, validating our approach.",
  },
  {
    year: "2021",
    title: "Philosophical Shift",
    description: "Integration of deeper risk frameworks and patience-based strategies.",
  },
  { year: "2024", title: "Today", description: "Continuing the ascent with unwavering discipline and precision." },
]

export function JourneyMap() {
  return (
    <section className="py-32 bg-[#1A1A1A] border-t border-[#333333]/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <ScrollReveal>
          <div className="text-center mb-20">
            <p className="text-[#D9A441] text-xs font-light tracking-[0.3em] uppercase mb-4">Our Path</p>
            <h2 className="text-3xl md:text-4xl font-extralight text-[#E0E0E0] tracking-wide">Journey Map</h2>
          </div>
        </ScrollReveal>

        {/* Vertical Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#333333] via-[#D9A441]/30 to-[#333333] hidden md:block" />

          <div className="space-y-16">
            {milestones.map((milestone, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <div
                  className={`relative flex items-center gap-8 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  {/* Content */}
                  <div className={`flex-1 ${index % 2 === 0 ? "md:text-right md:pr-12" : "md:text-left md:pl-12"}`}>
                    <span className="text-[#D9A441] text-sm font-light tracking-[0.2em]">{milestone.year}</span>
                    <h3 className="text-xl font-light text-[#E0E0E0] mt-2 mb-3">{milestone.title}</h3>
                    <p className="text-[#888888] text-sm font-light leading-relaxed">{milestone.description}</p>
                  </div>

                  {/* Center dot */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-[#D9A441] bg-[#1A1A1A] z-10" />

                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block flex-1" />
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Mountain peak at bottom */}
          <div className="mt-16 flex justify-center">
            <svg className="w-16 h-16 text-[#D9A441] opacity-30" viewBox="0 0 64 64" fill="none">
              <path d="M32 8L56 56H8L32 8Z" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
