"use client"

import { useEffect, useState } from "react"

export function HomeHero() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
  }, [])

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background Image with slow pan */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center animate-slow-pan"
          style={{
            backgroundImage:
              "url(/placeholder.svg?height=1200&width=1920&query=dramatic%20mountain%20climber%20silhouette%20ascending%20steep%20rocky%20ridge%20at%20dawn%20cinematic%20black%20and%20white)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A]/60 via-[#1A1A1A]/40 to-[#1A1A1A]" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6">
        <div
          className={`text-center transition-all duration-1000 delay-300 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {/* Small tagline */}
          <p className="text-[#888888] text-xs font-light tracking-[0.4em] uppercase mb-8">Quantitative Research</p>

          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extralight tracking-[0.1em] text-[#E0E0E0] mb-6">
            Upward.
          </h1>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extralight tracking-[0.1em] text-[#E0E0E0]">Always.</h1>

          {/* Thin line accent */}
          <div className="w-16 h-px bg-[#D9A441] mx-auto mt-12 mb-8" />

          {/* Subtitle */}
          <p className="text-[#888888] text-sm font-light tracking-[0.15em] max-w-md mx-auto leading-relaxed">
            Disciplined research for Indian markets.
            <br />
            Patient capital. Precise execution.
          </p>
        </div>

        {/* Scroll indicator */}
        <div
          className={`absolute bottom-12 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-700 ${loaded ? "opacity-100" : "opacity-0"}`}
        >
          <div className="flex flex-col items-center gap-3">
            <span className="text-[#666666] text-xs font-light tracking-[0.2em] uppercase">Scroll</span>
            <div className="w-px h-12 bg-gradient-to-b from-[#666666] to-transparent" />
          </div>
        </div>
      </div>

      {/* Mountain line decoration */}
      <svg
        className="absolute bottom-0 left-0 right-0 w-full h-32 pointer-events-none"
        viewBox="0 0 1440 128"
        preserveAspectRatio="none"
      >
        <path d="M0,128 L0,64 Q180,32 360,64 T720,48 T1080,72 T1440,40 L1440,128 Z" fill="#1A1A1A" />
      </svg>
    </section>
  )
}
