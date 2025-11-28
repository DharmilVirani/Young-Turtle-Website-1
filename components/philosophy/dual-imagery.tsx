"use client"

import { ScrollReveal } from "@/components/scroll-reveal"

export function DualImagery() {
  return (
    <section className="py-32 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <ScrollReveal>
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-4">
            {/* Left: Stormy */}
            <div className="relative aspect-[4/3] overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage:
                    "url(/placeholder.svg?height=600&width=800&query=stormy%20mountain%20dark%20clouds%20dramatic%20lightning%20severe%20weather%20cinematic)",
                }}
              />
              <div className="absolute inset-0 bg-[#1A1A1A]/50" />

              {/* Label */}
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[#888888] text-xs font-light tracking-[0.2em] uppercase">Where most operate</span>
                <h3 className="text-2xl font-extralight text-[#E0E0E0] mt-2">The Storm</h3>
              </div>
            </div>

            {/* Right: Calm peak */}
            <div className="relative aspect-[4/3] overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage:
                    "url(/placeholder.svg?height=600&width=800&query=serene%20mountain%20peak%20above%20clouds%20golden%20sunset%20peaceful%20calm%20cinematic)",
                }}
              />
              <div className="absolute inset-0 bg-[#1A1A1A]/30" />

              {/* Label */}
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[#D9A441] text-xs font-light tracking-[0.2em] uppercase">Where we operate</span>
                <h3 className="text-2xl font-extralight text-[#E0E0E0] mt-2">Above the Clouds</h3>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Caption */}
        <ScrollReveal delay={200}>
          <div className="text-center mt-12">
            <p className="text-[#888888] text-lg font-light italic max-w-2xl mx-auto">
              "Most people operate in storms. We operate above them."
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
