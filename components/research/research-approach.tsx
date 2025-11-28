"use client"

import { ScrollReveal } from "@/components/scroll-reveal"

export function ResearchApproach() {
  return (
    <section className="py-32 bg-[#1A1A1A]">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-[#D9A441] text-xs font-light tracking-[0.3em] uppercase mb-4">Our Approach</p>
            <h2 className="text-3xl md:text-4xl font-extralight text-[#E0E0E0] tracking-wide">Research Philosophy</h2>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="prose prose-invert max-w-none">
            <div className="space-y-8 text-[#888888] font-light leading-relaxed">
              <p className="text-lg">
                At Young Turtle, research is not a department—it is the entire firm. Every decision we make, every
                position we take, every system we build begins and ends with rigorous quantitative analysis.
              </p>

              <div className="grid md:grid-cols-2 gap-8 my-12">
                <div className="p-6 border-l-2 border-[#D9A441]/50">
                  <h4 className="text-[#E0E0E0] text-lg font-light mb-3">Evidence-Based</h4>
                  <p className="text-sm">
                    We do not trade on conviction. We trade on evidence. If data does not support a hypothesis, we
                    abandon it—no matter how elegant the theory.
                  </p>
                </div>
                <div className="p-6 border-l-2 border-[#D9A441]/50">
                  <h4 className="text-[#E0E0E0] text-lg font-light mb-3">Process-Driven</h4>
                  <p className="text-sm">
                    Every model follows the same rigorous development process. This consistency ensures quality and
                    allows for systematic improvement over time.
                  </p>
                </div>
              </div>

              <blockquote className="border-l-2 border-[#D9A441] pl-6 my-12">
                <p className="text-xl text-[#E0E0E0] font-extralight italic">
                  "In research, patience is not a virtue—it is a requirement. The shortcuts that save time in
                  development cost fortunes in production."
                </p>
              </blockquote>

              <p>
                Our commitment to thorough research means we deploy fewer strategies than many of our peers. But those
                we do deploy have been tested, validated, and refined to a degree that gives us confidence in their
                long-term performance.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
