"use client"

import { useEffect, useRef } from "react"

export function MountainLineSVG({ className = "" }: { className?: string }) {
  const pathRef = useRef<SVGPathElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && pathRef.current) {
            pathRef.current.style.animation = "drawLine 3s ease-out forwards"
          }
        })
      },
      { threshold: 0.3 },
    )

    if (pathRef.current) {
      observer.observe(pathRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <svg className={className} viewBox="0 0 800 200" fill="none" preserveAspectRatio="xMidYMid meet">
      <path
        ref={pathRef}
        d="M0,180 L100,140 L200,160 L300,80 L400,40 L500,100 L600,60 L700,120 L800,80"
        stroke="#D9A441"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="animate-draw-line"
        style={{ strokeDasharray: 1000, strokeDashoffset: 1000 }}
      />
    </svg>
  )
}
