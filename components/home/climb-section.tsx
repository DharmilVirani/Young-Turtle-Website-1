"use client"

import { ScrollReveal } from "@/components/scroll-reveal"
import { MountainLineSVG } from "@/components/mountain-line-svg"

export function ClimbSection() {
  return (
    <section className="py-32 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Image */}
          <ScrollReveal>
            <div className="relative aspect-[4/5] overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url(/placeholder.svg?height=800&width=640&query=dramatic%20mountain%20ridge%20in%20fog%20black%20and%20white%20cinematic%20moody)",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-transparent" />

              {/* Mountain line overlay */}
              <MountainLineSVG className="absolute bottom-8 left-8 right-8 h-16 opacity-60" />
            </div>
          </ScrollReveal>

          {/* Right: Content */}
          <div className="lg:pl-8">
            <ScrollReveal>
              <p className="text-[#D9A441] text-xs font-light tracking-[0.3em] uppercase mb-6">The Climb</p>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <h2 className="text-3xl md:text-4xl font-extralight text-[#E0E0E0] tracking-wide mb-8 leading-tight">
                Every step reveals
                <br />
                what the last obscured.
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="space-y-6 text-[#888888] font-light leading-relaxed">
                <p>
                  In the mountains, as in markets, progress is measured not by speed but by the quality of each
                  decision. The climber who rushes exhausts themselves before the summit. The climber who pauses,
                  observes, and moves with intention reaches heights others only imagine.
                </p>
                <p>
                  Our research philosophy mirrors this ancient wisdom. We do not chase trends or react to noise. We
                  study, we model, we test, and only then do we act. This patience—this disciplined approach to the
                  ascent—is what separates sustainable returns from fleeting gains.
                </p>
                <p>
                  The mountain does not reward haste. Neither do the markets. Both reward those who understand that the
                  path upward is earned through careful preparation and unwavering focus.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="mt-10 pt-10 border-t border-[#333333]/50">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-px bg-[#D9A441]" />
                  <span className="text-[#888888] text-xs font-light tracking-[0.2em] uppercase">
                    Discipline defines the summit
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
