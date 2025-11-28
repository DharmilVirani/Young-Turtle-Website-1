"use client"

import { ScrollReveal } from "@/components/scroll-reveal"
import { AnimatedCounter } from "@/components/animated-counter"

const metrics = [
  { value: 847, suffix: "+", label: "Models Tested" },
  { value: 12, suffix: "", label: "Years of Market Study" },
  { value: 2.4, suffix: "M+", label: "Data Points Processed", isDecimal: true },
  { value: 18000, suffix: "+", label: "Research Hours Logged" },
]

export function MetricsBar() {
  return (
    <section className="py-20 bg-[#1A1A1A] border-y border-[#333333]/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <ScrollReveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {metrics.map((metric, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl lg:text-5xl font-extralight text-[#E0E0E0] mb-3">
                  {metric.isDecimal ? (
                    <span className="tabular-nums">2.4M+</span>
                  ) : (
                    <AnimatedCounter end={metric.value} suffix={metric.suffix} duration={2500} />
                  )}
                </div>
                <p className="text-[#888888] text-xs font-light tracking-[0.15em] uppercase">{metric.label}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
