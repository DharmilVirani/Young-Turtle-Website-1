"use client"

import { useState, useEffect } from "react"
import { ScrollReveal } from "@/components/scroll-reveal"

const principles = [
  {
    title: "Deep Work",
    description: "We engage in focused, uninterrupted research. Distraction is the enemy of insight.",
  },
  {
    title: "Silent Research",
    description: "Our best work happens away from the noise. We publish results, not predictions.",
  },
  {
    title: "Unbiased Modeling",
    description: "Data speaks. We listen. Our models are built on evidence, not conviction.",
  },
  {
    title: "Clarity over Speed",
    description: "We would rather be right slowly than wrong quickly. Understanding trumps reaction.",
  },
  {
    title: "Consistency over Emotion",
    description: "Process removes emotion. Emotion destroys process. We trust our frameworks.",
  },
]

export function PrinciplesCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % principles.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [isPaused])

  return (
    <section className="py-32 bg-[#1A1A1A] border-t border-[#333333]/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-[#D9A441] text-xs font-light tracking-[0.3em] uppercase mb-4">How We Operate</p>
            <h2 className="text-3xl md:text-4xl font-extralight text-[#E0E0E0] tracking-wide">Our Principles</h2>
          </div>
        </ScrollReveal>

        {/* Carousel */}
        <div className="relative" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
          {/* Cards Container */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {principles.map((principle, index) => (
                <div key={index} className="w-full flex-shrink-0 px-4">
                  <div className="max-w-2xl mx-auto text-center py-16">
                    <span className="text-[#D9A441] text-xs font-light tracking-[0.2em]">0{index + 1}</span>
                    <h3 className="text-3xl md:text-4xl font-extralight text-[#E0E0E0] mt-6 mb-6">{principle.title}</h3>
                    <p className="text-[#888888] text-lg font-light leading-relaxed">{principle.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-3 mt-8">
            {principles.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-8 h-1 transition-all duration-300 ${
                  index === activeIndex ? "bg-[#D9A441]" : "bg-[#333333] hover:bg-[#444444]"
                }`}
              />
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={() => setActiveIndex((prev) => (prev - 1 + principles.length) % principles.length)}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 border border-[#333333] flex items-center justify-center hover:border-[#D9A441]/50 transition-colors duration-300"
          >
            <svg className="w-5 h-5 text-[#888888]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => setActiveIndex((prev) => (prev + 1) % principles.length)}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 border border-[#333333] flex items-center justify-center hover:border-[#D9A441]/50 transition-colors duration-300"
          >
            <svg className="w-5 h-5 text-[#888888]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
