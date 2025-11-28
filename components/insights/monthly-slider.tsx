"use client"

import { useRef, useState } from "react"
import { ScrollReveal } from "@/components/scroll-reveal"

const monthlyInsights = [
  {
    month: "November 2024",
    title: "Volatility Compression and Breakout Signals",
    summary:
      "Extended periods of low volatility often precede significant moves. Our analysis of recent compression patterns and potential implications.",
  },
  {
    month: "October 2024",
    title: "Sector Rotation Dynamics in Q3",
    summary: "Tracking capital flows across sectors and identifying emerging patterns in institutional positioning.",
  },
  {
    month: "September 2024",
    title: "FII Flows and Currency Correlation",
    summary: "Examining the relationship between foreign institutional investment patterns and INR movements.",
  },
  {
    month: "August 2024",
    title: "Earnings Quality Metrics",
    summary: "Our framework for distinguishing sustainable earnings growth from accounting artifacts.",
  },
  {
    month: "July 2024",
    title: "Small-Cap Liquidity Analysis",
    summary: "Understanding trading costs and optimal execution strategies in the small-cap segment.",
  },
]

export function MonthlySlider() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const cardWidth = 400
      const newIndex =
        direction === "left" ? Math.max(0, activeIndex - 1) : Math.min(monthlyInsights.length - 1, activeIndex + 1)
      setActiveIndex(newIndex)
      scrollRef.current.scrollTo({
        left: newIndex * cardWidth,
        behavior: "smooth",
      })
    }
  }

  return (
    <section className="py-32 bg-[#1A1A1A] border-t border-[#333333]/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <ScrollReveal>
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-[#D9A441] text-xs font-light tracking-[0.3em] uppercase mb-4">Monthly Review</p>
              <h2 className="text-3xl md:text-4xl font-extralight text-[#E0E0E0] tracking-wide">Recent Insights</h2>
            </div>

            {/* Navigation */}
            <div className="hidden md:flex items-center gap-4">
              <button
                onClick={() => scroll("left")}
                disabled={activeIndex === 0}
                className="w-12 h-12 border border-[#333333] flex items-center justify-center hover:border-[#D9A441]/50 transition-colors duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <svg className="w-5 h-5 text-[#888888]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={() => scroll("right")}
                disabled={activeIndex === monthlyInsights.length - 1}
                className="w-12 h-12 border border-[#333333] flex items-center justify-center hover:border-[#D9A441]/50 transition-colors duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <svg className="w-5 h-5 text-[#888888]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Slider */}
        <div
          ref={scrollRef}
          className="overflow-x-auto scrollbar-hide scroll-smooth"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          <div className="flex gap-6 pb-4">
            {monthlyInsights.map((insight, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <article className="w-[350px] lg:w-[400px] flex-shrink-0 group p-8 border border-[#333333]/50 bg-[#222222]/20 hover:border-[#D9A441]/30 transition-all duration-500">
                  <span className="text-[#D9A441] text-xs font-light tracking-[0.2em] uppercase">{insight.month}</span>

                  <h3 className="text-xl font-light text-[#E0E0E0] mt-4 mb-4 group-hover:text-[#D9A441] transition-colors duration-300">
                    {insight.title}
                  </h3>

                  <p className="text-[#888888] text-sm font-light leading-relaxed">{insight.summary}</p>

                  <div className="mt-6 flex items-center gap-2 text-[#888888] text-xs font-light group-hover:text-[#D9A441] transition-colors duration-300">
                    Read Full Analysis
                    <svg
                      className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Progress indicators */}
        <div className="flex justify-center gap-2 mt-8 md:hidden">
          {monthlyInsights.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setActiveIndex(index)
                scrollRef.current?.scrollTo({
                  left: index * 350,
                  behavior: "smooth",
                })
              }}
              className={`w-8 h-1 transition-all duration-300 ${
                index === activeIndex ? "bg-[#D9A441]" : "bg-[#333333]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
