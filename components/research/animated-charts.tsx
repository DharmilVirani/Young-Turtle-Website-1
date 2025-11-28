"use client"

import { useEffect, useRef, useState } from "react"
import { ScrollReveal } from "@/components/scroll-reveal"

// Simulated data
const generateData = (length: number, volatility = 1) => {
  const data = []
  let value = 50
  for (let i = 0; i < length; i++) {
    value += (Math.random() - 0.48) * volatility * 3
    value = Math.max(20, Math.min(80, value))
    data.push(value)
  }
  return data
}

function AnimatedLineChart({ data, color = "#888888", delay = 0 }: { data: number[]; color?: string; delay?: number }) {
  const pathRef = useRef<SVGPathElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => setIsVisible(true), delay)
          }
        })
      },
      { threshold: 0.3 },
    )

    if (pathRef.current?.parentElement) {
      observer.observe(pathRef.current.parentElement)
    }

    return () => observer.disconnect()
  }, [delay])

  const pathD = data
    .map((value, index) => {
      const x = (index / (data.length - 1)) * 100
      const y = 100 - value
      return `${index === 0 ? "M" : "L"} ${x} ${y}`
    })
    .join(" ")

  return (
    <svg className="w-full h-32" viewBox="0 0 100 100" preserveAspectRatio="none">
      {/* Grid lines */}
      {[25, 50, 75].map((y) => (
        <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="#333333" strokeWidth="0.2" />
      ))}

      {/* Data line */}
      <path
        ref={pathRef}
        d={pathD}
        fill="none"
        stroke={color}
        strokeWidth="0.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: 300,
          strokeDashoffset: isVisible ? 0 : 300,
          transition: "stroke-dashoffset 2s ease-out",
        }}
      />
    </svg>
  )
}

export function AnimatedCharts() {
  const [chartData] = useState(() => ({
    signal: generateData(50, 0.8),
    noise: generateData(50, 2),
    filtered: generateData(50, 0.5),
  }))

  return (
    <section className="py-32 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-[#D9A441] text-xs font-light tracking-[0.3em] uppercase mb-4">Visualization</p>
            <h2 className="text-3xl md:text-4xl font-extralight text-[#E0E0E0] tracking-wide">Signal vs Noise</h2>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-3 gap-8">
          <ScrollReveal>
            <div className="p-6 border border-[#333333]/50 bg-[#222222]/20">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[#888888] text-xs font-light tracking-[0.15em] uppercase">Raw Market Data</span>
                <span className="text-[#666666] text-xs">High Noise</span>
              </div>
              <AnimatedLineChart data={chartData.noise} color="#666666" delay={0} />
              <p className="text-[#888888] text-xs font-light mt-4">
                Unfiltered market data contains substantial noise that obscures meaningful patterns.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="p-6 border border-[#333333]/50 bg-[#222222]/20">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[#888888] text-xs font-light tracking-[0.15em] uppercase">Signal Isolation</span>
                <span className="text-[#D9A441] text-xs">Processing</span>
              </div>
              <AnimatedLineChart data={chartData.signal} color="#C6B89B" delay={400} />
              <p className="text-[#888888] text-xs font-light mt-4">
                Our proprietary filters begin separating signal from noise through statistical analysis.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={400}>
            <div className="p-6 border border-[#D9A441]/30 bg-[#222222]/20">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[#888888] text-xs font-light tracking-[0.15em] uppercase">Clean Signal</span>
                <span className="text-[#D9A441] text-xs">Actionable</span>
              </div>
              <AnimatedLineChart data={chartData.filtered} color="#D9A441" delay={800} />
              <p className="text-[#888888] text-xs font-light mt-4">
                The refined signal reveals clear, actionable patterns for systematic trading.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
