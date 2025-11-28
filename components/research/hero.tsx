"use client"

import { useEffect, useState } from "react"

export function ResearchHero() {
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
              "url(/placeholder.svg?height=1200&width=1920&query=abstract%20data%20visualization%20flowing%20particles%20dark%20background%20minimal%20cinematic)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A]/80 via-[#1A1A1A]/60 to-[#1A1A1A]" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6">
        <div
          className={`text-center transition-all duration-1000 delay-300 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="text-[#888888] text-xs font-light tracking-[0.4em] uppercase mb-8">Quantitative Research</p>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extralight tracking-[0.1em] text-[#E0E0E0] mb-6">
            Deep Analysis.
          </h1>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extralight tracking-[0.1em] text-[#E0E0E0]">
            Clear Signals.
          </h1>

          <div className="w-16 h-px bg-[#D9A441] mx-auto mt-12 mb-8" />

          <p className="text-[#888888] text-sm font-light tracking-[0.15em] max-w-lg mx-auto leading-relaxed">
            Our research methodology distills complexity into clarity.
            <br />
            Every model is tested. Every signal is validated.
          </p>
        </div>

        {/* Scroll indicator */}
        <div
          className={`absolute bottom-12 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-700 ${loaded ? "opacity-100" : "opacity-0"}`}
        >
          <div className="flex flex-col items-center gap-3">
            <span className="text-[#666666] text-xs font-light tracking-[0.2em] uppercase">Explore</span>
            <div className="w-px h-12 bg-gradient-to-b from-[#666666] to-transparent" />
          </div>
        </div>
      </div>

      {/* Wave pattern */}
      <svg
        className="absolute bottom-0 left-0 right-0 w-full h-24 pointer-events-none"
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
      >
        <path d="M0,96 L0,48 Q360,0 720,48 T1440,24 L1440,96 Z" fill="#1A1A1A" />
      </svg>
    </section>
  )
}
