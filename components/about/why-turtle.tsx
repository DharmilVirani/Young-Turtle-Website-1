"use client"

import { ScrollReveal } from "@/components/scroll-reveal"

export function WhyTurtle() {
  return (
    <section className="py-32 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Visual */}
          <ScrollReveal>
            <div className="relative">
              <div className="aspect-square relative">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url(/placeholder.svg?height=600&width=600&query=turtle%20shell%20pattern%20close%20up%20geometric%20natural%20texture%20minimal)",
                  }}
                />
                <div className="absolute inset-0 bg-[#1A1A1A]/40" />

                {/* Geometric overlay */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                  <polygon
                    points="50,10 90,30 90,70 50,90 10,70 10,30"
                    fill="none"
                    stroke="#D9A441"
                    strokeWidth="0.3"
                    opacity="0.5"
                  />
                </svg>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Philosophy */}
          <div>
            <ScrollReveal>
              <p className="text-[#D9A441] text-xs font-light tracking-[0.3em] uppercase mb-6">The Name</p>
              <h2 className="text-3xl md:text-4xl font-extralight text-[#E0E0E0] tracking-wide mb-8">
                Why the Turtle?
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="space-y-6 text-[#888888] font-light leading-relaxed">
                <p>
                  The turtle is ancient. It moves with intention. Where others rush and falter, the turtle
                  proceeds—slow, steady, unshakeable. It carries its protection with it. It does not need to prove
                  itself through speed.
                </p>
                <p>
                  In Indian philosophy, the turtle represents Kurma—stability, patience, the bearing of great weight
                  without complaint. In markets, these qualities separate those who endure from those who flame out.
                </p>
                <p>
                  We chose this name not as aspiration, but as commitment. Every model we build, every position we take,
                  every decision we make reflects the turtle's wisdom: that consistency compounds, that patience pays,
                  and that the methodical path is the surest one to the summit.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="mt-10 p-6 border-l-2 border-[#D9A441]/50 bg-[#222222]/30">
                <blockquote className="text-[#E0E0E0] text-lg font-extralight italic">
                  "Slow is smooth. Smooth is fast."
                </blockquote>
                <p className="text-[#888888] text-xs font-light tracking-[0.15em] uppercase mt-3">— Military Wisdom</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
