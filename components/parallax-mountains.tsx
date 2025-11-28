"use client"

import { useEffect, useState } from "react"

export function ParallaxMountains() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Back layer - slowest */}
      <svg
        className="absolute bottom-0 w-full h-[60%] transition-transform duration-100"
        style={{ transform: `translateY(${scrollY * 0.1}px)` }}
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
      >
        <path d="M0,400 L0,280 Q180,200 360,260 T720,180 T1080,240 T1440,200 L1440,400 Z" fill="#222222" />
      </svg>

      {/* Middle layer */}
      <svg
        className="absolute bottom-0 w-full h-[50%] transition-transform duration-100"
        style={{ transform: `translateY(${scrollY * 0.15}px)` }}
        viewBox="0 0 1440 350"
        preserveAspectRatio="none"
      >
        <path d="M0,350 L0,220 Q240,120 480,200 T960,140 T1440,180 L1440,350 Z" fill="#282828" />
      </svg>

      {/* Front layer - fastest */}
      <svg
        className="absolute bottom-0 w-full h-[40%] transition-transform duration-100"
        style={{ transform: `translateY(${scrollY * 0.2}px)` }}
        viewBox="0 0 1440 300"
        preserveAspectRatio="none"
      >
        <path d="M0,300 L0,180 Q360,80 720,160 T1440,120 L1440,300 Z" fill="#1A1A1A" />
      </svg>

      {/* Peak accent */}
      <svg
        className="absolute bottom-[30%] left-1/2 -translate-x-1/2 w-[400px] h-[200px] transition-transform duration-100"
        style={{ transform: `translate(-50%, ${scrollY * 0.05}px)` }}
        viewBox="0 0 400 200"
      >
        <path d="M200,0 L350,200 L50,200 Z" fill="none" stroke="#D9A441" strokeWidth="0.5" opacity="0.3" />
      </svg>
    </div>
  )
}
