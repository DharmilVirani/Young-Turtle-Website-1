"use client"

import { useEffect, useState } from "react"

export function ContactHero() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
  }, [])

  return (
    <section className="relative h-[70vh] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center animate-slow-pan"
          style={{
            backgroundImage:
              "url(/placeholder.svg?height=1200&width=1920&query=wind%20blowing%20over%20mountain%20rocks%20misty%20meditative%20cinematic%20landscape)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A]/70 via-[#1A1A1A]/50 to-[#1A1A1A]" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6">
        <div
          className={`text-center transition-all duration-1000 delay-300 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="text-[#888888] text-xs font-light tracking-[0.4em] uppercase mb-8">Connect</p>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extralight tracking-[0.1em] text-[#E0E0E0] mb-6">
            Begin the
          </h1>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extralight tracking-[0.1em] text-[#E0E0E0]">
            Conversation
          </h1>

          <div className="w-16 h-px bg-[#D9A441] mx-auto mt-12 mb-8" />

          <p className="text-[#888888] text-sm font-light tracking-[0.15em] max-w-lg mx-auto leading-relaxed">
            Every partnership begins with understanding.
            <br />
            We look forward to learning about your goals.
          </p>
        </div>
      </div>

      {/* Mountain silhouette */}
      <svg
        className="absolute bottom-0 left-0 right-0 w-full h-24 pointer-events-none"
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
      >
        <path d="M0,96 L0,48 Q480,0 960,48 T1440,24 L1440,96 Z" fill="#1A1A1A" />
      </svg>
    </section>
  )
}
