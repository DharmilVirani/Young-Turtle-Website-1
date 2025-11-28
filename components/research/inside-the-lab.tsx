"use client"

import { ScrollReveal } from "@/components/scroll-reveal"

const articles = [
  {
    title: "How We Isolate Noise",
    description:
      "A deep dive into our proprietary signal filtering methodology and why most market movements are meaningless.",
    readTime: "8 min read",
  },
  {
    title: "How We Refine Parameters",
    description: "The iterative process of parameter optimization without overfitting—walking the tightrope.",
    readTime: "12 min read",
  },
  {
    title: "Why Slow Testing Matters",
    description: "Rushing to market is the fastest way to failure. Our case for patient, thorough backtesting.",
    readTime: "6 min read",
  },
  {
    title: "Our Risk Layers Explained",
    description: "Multiple layers of risk management ensure no single position threatens the whole.",
    readTime: "10 min read",
  },
]

export function InsideTheLab() {
  return (
    <section className="py-32 bg-[#1A1A1A] border-t border-[#333333]/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left: Image */}
          <ScrollReveal>
            <div className="relative aspect-[4/3] overflow-hidden sticky top-32">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url(/placeholder.svg?height=600&width=800&query=minimalist%20research%20desk%20with%20multiple%20monitors%20showing%20data%20dark%20moody%20lighting)",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-[#1A1A1A]/30" />

              {/* Overlay text */}
              <div className="absolute bottom-8 left-8">
                <p className="text-[#D9A441] text-xs font-light tracking-[0.3em] uppercase mb-2">Inside</p>
                <h3 className="text-3xl font-extralight text-[#E0E0E0]">The Lab</h3>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Articles */}
          <div>
            <ScrollReveal>
              <p className="text-[#888888] text-sm font-light leading-relaxed mb-12">
                Our research process is rigorous, iterative, and transparent. These articles provide insight into how we
                approach quantitative research.
              </p>
            </ScrollReveal>

            <div className="space-y-6">
              {articles.map((article, index) => (
                <ScrollReveal key={index} delay={index * 100}>
                  <article className="group p-6 border border-[#333333]/50 bg-[#222222]/20 hover:border-[#D9A441]/30 transition-all duration-500 cursor-pointer">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h4 className="text-lg font-light text-[#E0E0E0] mb-2 group-hover:text-[#D9A441] transition-colors duration-300">
                          {article.title}
                        </h4>
                        <p className="text-[#888888] text-sm font-light leading-relaxed">{article.description}</p>
                        <span className="text-[#666666] text-xs font-light mt-3 block">{article.readTime}</span>
                      </div>
                      <svg
                        className="w-5 h-5 text-[#888888] flex-shrink-0 transform group-hover:translate-x-1 group-hover:text-[#D9A441] transition-all duration-300"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
