"use client"

import { ScrollReveal } from "@/components/scroll-reveal"

export function AscentEssay() {
  return (
    <section className="py-32 bg-[#1A1A1A] border-t border-[#333333]/30">
      <div className="max-w-3xl mx-auto px-6 lg:px-12">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-[#D9A441] text-xs font-light tracking-[0.3em] uppercase mb-4">Essay</p>
            <h2 className="text-3xl md:text-4xl font-extralight text-[#E0E0E0] tracking-wide">
              The Philosophy of the Ascent
            </h2>
          </div>
        </ScrollReveal>

        <article className="space-y-8">
          <ScrollReveal delay={100}>
            <p className="text-[#888888] font-light leading-relaxed text-lg first-letter:text-5xl first-letter:font-extralight first-letter:text-[#D9A441] first-letter:float-left first-letter:mr-3 first-letter:mt-1">
              There is a reason we chose the mountain as our metaphor. Not because it sounds impressive, but because it
              is true. The work of quantitative research mirrors the work of climbing in ways that are both literal and
              profound.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <p className="text-[#888888] font-light leading-relaxed text-lg">
              Consider what the mountain demands: preparation before action, patience during difficulty, precision in
              every step. The climber who rushes exhausts themselves before the crux. The climber who ignores conditions
              courts disaster. The climber who estimates where to place their foot finds themselves falling.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="my-12 pl-6 border-l-2 border-[#D9A441]/50">
              <p className="text-xl text-[#E0E0E0] font-extralight italic leading-relaxed">
                Markets, like mountains, do not forgive carelessness. They do not reward enthusiasm alone. They reward
                those who have done the work, who understand the terrain, who move with intention rather than impulse.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={250}>
            <p className="text-[#888888] font-light leading-relaxed text-lg">
              We call our philosophy "The Ascent" because it captures what we believe about sustainable success. The
              summit is not reached in a single bound. It is reached through countless careful steps, each one building
              on the last, each one preparing for the next.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <p className="text-[#888888] font-light leading-relaxed text-lg">
              Our research process reflects this belief. We do not seek shortcuts. We do not chase quick returns. We
              build models slowly, test them thoroughly, and deploy them only when we have earned confidence through
              rigorous validation.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={350}>
            <p className="text-[#888888] font-light leading-relaxed text-lg">
              This approach requires something increasingly rare in financial markets: the willingness to be patient.
              The willingness to let others rush ahead while we ensure our footing is secure. The willingness to
              prioritize long-term sustainability over short-term performance.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={400}>
            <div className="my-12 p-8 bg-[#222222]/30 border border-[#333333]/50">
              <p className="text-[#E0E0E0] font-light leading-relaxed text-lg text-center">
                The mountain has no interest in your timeline. Neither do the markets.
                <br />
                <span className="text-[#888888] text-sm mt-2 block">
                  Both reward only those who respect this truth.
                </span>
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={450}>
            <p className="text-[#888888] font-light leading-relaxed text-lg">
              We named ourselves Young Turtle not as aspiration but as commitment. The turtle carries its protection
              with it. It moves deliberately. It does not need to prove itself through speed. And yet, given enough
              time, it reaches the summit.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={500}>
            <p className="text-[#888888] font-light leading-relaxed text-lg">
              This is what we offer our partners: not excitement, but steadiness. Not speed, but reliability. Not
              promises of extraordinary returns, but a commitment to sustainable, disciplined capital growth.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={550}>
            <p className="text-[#E0E0E0] font-light leading-relaxed text-lg">
              The ascent continues. Step by patient step.
            </p>
          </ScrollReveal>
        </article>
      </div>
    </section>
  )
}
