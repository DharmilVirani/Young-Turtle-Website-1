"use client"

import { useRef, useEffect, useState } from "react"
import { ScrollReveal } from "@/components/scroll-reveal"

const timelineSteps = [
  { step: "01", title: "Idea", description: "Observation sparks hypothesis" },
  { step: "02", title: "Hypothesis", description: "Framework for testing" },
  { step: "03", title: "Modeling", description: "Quantitative construction" },
  { step: "04", title: "Backtesting", description: "Historical validation" },
  { step: "05", title: "Refinement", description: "Parameter optimization" },
  { step: "06", title: "Evaluation", description: "Risk assessment" },
  { step: "07", title: "Deployment", description: "Live implementation" },
]

export function ResearchTimeline() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10)
    }
  }

  useEffect(() => {
    checkScroll()
    const ref = scrollRef.current
    if (ref) {
      ref.addEventListener("scroll", checkScroll)
      return () => ref.removeEventListener("scroll", checkScroll)
    }
  }, [])

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 320
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  return (
    <section className="py-32 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-[#D9A441] text-xs font-light tracking-[0.3em] uppercase mb-4">Our Process</p>
            <h2 className="text-3xl md:text-4xl font-extralight text-[#E0E0E0] tracking-wide">
              Deep Research Timeline
            </h2>
          </div>
        </ScrollReveal>

        {/* Timeline Container */}
        <div className="relative">
          {/* Scroll Buttons */}
          <button
            onClick={() => scroll("left")}
            className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-[#222222] border border-[#333333] flex items-center justify-center transition-all duration-300 ${canScrollLeft ? "opacity-100" : "opacity-0 pointer-events-none"}`}
          >
            <svg className="w-5 h-5 text-[#E0E0E0]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => scroll("right")}
            className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-[#222222] border border-[#333333] flex items-center justify-center transition-all duration-300 ${canScrollRight ? "opacity-100" : "opacity-0 pointer-events-none"}`}
          >
            <svg className="w-5 h-5 text-[#E0E0E0]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Scrollable Timeline */}
          <div
            ref={scrollRef}
            className="overflow-x-auto scrollbar-hide scroll-smooth"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            <div className="flex gap-6 pb-4 px-4 min-w-max">
              {timelineSteps.map((item, index) => (
                <ScrollReveal key={index} delay={index * 100}>
                  <div className="w-64 group">
                    <div className="relative p-8 bg-[#222222]/50 border border-[#333333]/50 hover:border-[#D9A441]/30 transition-all duration-500">
                      {/* Step number */}
                      <span className="text-[#D9A441] text-xs font-light tracking-[0.2em]">{item.step}</span>

                      {/* Title */}
                      <h3 className="text-xl font-light text-[#E0E0E0] mt-4 mb-2">{item.title}</h3>

                      {/* Description */}
                      <p className="text-[#888888] text-sm font-light">{item.description}</p>

                      {/* Connector line */}
                      {index < timelineSteps.length - 1 && (
                        <div className="absolute top-1/2 -right-3 w-6 h-px bg-[#333333] group-hover:bg-[#D9A441]/50 transition-colors duration-500" />
                      )}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
