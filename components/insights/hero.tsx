"use client"

import { useEffect, useState } from "react"

export function InsightsHero() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
  }, [])

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center animate-slow-pan"
          style={{
            backgroundImage:
              "url(/placeholder.svg?height=1200&width=1920&query=research%20papers%20on%20desk%20minimal%20artistic%20cinematic%20dark%20moody%20lighting)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A]/80 via-[#1A1A1A]/60 to-[#1A1A1A]" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6">
        <div
          className={`text-center transition-all duration-1000 delay-300 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="text-[#888888] text-xs font-light tracking-[0.4em] uppercase mb-8">Research Insights</p>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extralight tracking-[0.1em] text-[#E0E0E0] mb-6">
            Observations
          </h1>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extralight tracking-[0.1em] text-[#E0E0E0]">
            from the Summit
          </h1>

          <div className="w-16 h-px bg-[#D9A441] mx-auto mt-12 mb-8" />

          <p className="text-[#888888] text-sm font-light tracking-[0.15em] max-w-lg mx-auto leading-relaxed">
            Selected research notes, market observations, and analytical frameworks.
            <br />
            Insights earned through disciplined study.
          </p>
        </div>

        {/* Scroll indicator */}
        <div
          className={`absolute bottom-12 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-700 ${loaded ? "opacity-100" : "opacity-0"}`}
        >
          <div className="flex flex-col items-center gap-3">
            <span className="text-[#666666] text-xs font-light tracking-[0.2em] uppercase">Read</span>
            <div className="w-px h-12 bg-gradient-to-b from-[#666666] to-transparent" />
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <svg
        className="absolute bottom-0 left-0 right-0 w-full h-24 pointer-events-none"
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
      >
        <path d="M0,96 L0,64 Q720,0 1440,64 L1440,96 Z" fill="#1A1A1A" />
      </svg>
    </section>
  )
}
