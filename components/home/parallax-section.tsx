"use client"

import { useEffect, useState } from "react"
import { ScrollReveal } from "@/components/scroll-reveal"
import { ParallaxMountains } from "@/components/parallax-mountains"

export function ParallaxSection() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section className="relative min-h-[80vh] bg-[#1A1A1A] overflow-hidden flex items-center">
      {/* Parallax Mountain Layers */}
      <ParallaxMountains />

      {/* Quote Overlay */}
      <div className="relative z-10 w-full">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <ScrollReveal>
            <blockquote className="text-2xl md:text-3xl lg:text-4xl font-extralight text-[#E0E0E0] leading-relaxed italic">
              "The climb sharpens the mind."
            </blockquote>
            <div className="w-12 h-px bg-[#D9A441] mx-auto mt-8" />
          </ScrollReveal>
        </div>
      </div>

      {/* Subtle fog overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-[#1A1A1A] to-transparent pointer-events-none" />
    </section>
  )
}
