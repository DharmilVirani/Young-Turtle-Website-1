"use client"

import { ScrollReveal } from "@/components/scroll-reveal"

const observations = [
  {
    date: "Nov 15, 2024",
    title: "Unusual options activity in banking sector",
    type: "Market Signal",
  },
  {
    date: "Nov 12, 2024",
    title: "Volume divergence in IT large-caps",
    type: "Technical",
  },
  {
    date: "Nov 8, 2024",
    title: "FII outflow acceleration noted",
    type: "Flow Data",
  },
  {
    date: "Nov 5, 2024",
    title: "Volatility term structure inversion",
    type: "Derivatives",
  },
  {
    date: "Oct 30, 2024",
    title: "Sector correlation breakdown emerging",
    type: "Statistical",
  },
  {
    date: "Oct 25, 2024",
    title: "Retail participation at 6-month high",
    type: "Flow Data",
  },
]

export function ObservationTimeline() {
  return (
    <section className="py-32 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-[#D9A441] text-xs font-light tracking-[0.3em] uppercase mb-4">Market Watch</p>
            <h2 className="text-3xl md:text-4xl font-extralight text-[#E0E0E0] tracking-wide">Observation Timeline</h2>
          </div>
        </ScrollReveal>

        <div className="max-w-3xl mx-auto">
          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#D9A441]/50 via-[#333333] to-transparent md:-translate-x-px" />

            <div className="space-y-8">
              {observations.map((observation, index) => (
                <ScrollReveal key={index} delay={index * 100}>
                  <div
                    className={`relative flex items-center gap-6 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                  >
                    {/* Timeline node */}
                    <div className="absolute left-0 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full border border-[#D9A441] bg-[#1A1A1A] z-10" />

                    {/* Content */}
                    <div className={`flex-1 ml-8 md:ml-0 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                      <div className="p-4 border border-[#333333]/30 bg-[#222222]/20 hover:border-[#D9A441]/20 transition-all duration-300">
                        <div className={`flex items-center gap-3 mb-2 ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                          <span className="text-[#666666] text-xs font-light">{observation.date}</span>
                          <span className="text-[#D9A441] text-xs font-light tracking-[0.1em] uppercase px-2 py-1 border border-[#D9A441]/30">
                            {observation.type}
                          </span>
                        </div>
                        <p className="text-[#E0E0E0] text-sm font-light">{observation.title}</p>
                      </div>
                    </div>

                    {/* Empty space */}
                    <div className="hidden md:block flex-1" />
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
