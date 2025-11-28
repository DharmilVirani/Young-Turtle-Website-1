"use client"

import { useEffect, useRef, useState } from "react"

const quotes = [
  "The mountain does not move. You do.",
  "Research is a climb, not a sprint.",
  "Every step is data.",
  "True insight is silent.",
  "Patience is the ultimate edge.",
]

function FadingQuote({ quote, delay }: { quote: string; delay: number }) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => setIsVisible(true), delay)
          }
        })
      },
      { threshold: 0.5 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [delay])

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
    >
      <blockquote className="text-3xl md:text-4xl lg:text-5xl font-extralight text-[#E0E0E0] text-center leading-tight italic">
        "{quote}"
      </blockquote>
    </div>
  )
}

export function QuoteWalls() {
  return (
    <section className="py-32 bg-[#1A1A1A] border-t border-[#333333]/30">
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-20">
          <p className="text-[#D9A441] text-xs font-light tracking-[0.3em] uppercase mb-4">Words We Live By</p>
        </div>

        <div className="space-y-32">
          {quotes.map((quote, index) => (
            <div key={index} className="relative">
              {/* Decorative line */}
              <div className="absolute left-1/2 -top-16 w-px h-8 bg-gradient-to-b from-transparent to-[#333333]" />

              <FadingQuote quote={quote} delay={index * 200} />

              {/* Subtle accent */}
              <div className="flex justify-center mt-8">
                <div className="w-2 h-2 rotate-45 border border-[#D9A441]/30" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
