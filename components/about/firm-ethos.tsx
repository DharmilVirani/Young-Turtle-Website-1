"use client"

import { ScrollReveal } from "@/components/scroll-reveal"

const ethosItems = [
  {
    title: "Discipline",
    description: "Every decision follows a process. Every process has been tested. We do not deviate from what works.",
    image: "/winding-mountain-climbing-path-through-rocky-terra.jpg",
  },
  {
    title: "Patience",
    description:
      "Markets reward those who wait. We build positions over time, not overnight. The turtle reaches the summit.",
    image: "/misty-mountain-valley-at-dawn-timelapse-clouds-flo.jpg",
  },
  {
    title: "Precision",
    description: "Parameters matter. Details compound. We measure twice and cut once, every single time.",
    image: "/ice-axe-embedded-in-snow-close-up-mountaineering-p.jpg",
  },
]

export function FirmEthos() {
  return (
    <section className="py-32 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <ScrollReveal>
          <div className="text-center mb-20">
            <p className="text-[#D9A441] text-xs font-light tracking-[0.3em] uppercase mb-4">Our Foundation</p>
            <h2 className="text-3xl md:text-4xl font-extralight text-[#E0E0E0] tracking-wide">Firm Ethos</h2>
          </div>
        </ScrollReveal>

        <div className="space-y-24">
          {ethosItems.map((item, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <div
                className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${index % 2 === 1 ? "lg:grid-flow-dense" : ""}`}
              >
                {/* Image */}
                <div className={`relative aspect-[3/2] overflow-hidden ${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
                    style={{ backgroundImage: `url(${item.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/30 to-transparent" />

                  {/* Number overlay */}
                  <div className="absolute top-6 left-6">
                    <span className="text-[#D9A441] text-xs font-light tracking-[0.2em]">0{index + 1}</span>
                  </div>
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
                  <h3 className="text-3xl md:text-4xl font-extralight text-[#E0E0E0] mb-6">{item.title}</h3>
                  <p className="text-[#888888] text-lg font-light leading-relaxed">{item.description}</p>
                  <div className="mt-8 w-16 h-px bg-[#333333]" />
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
