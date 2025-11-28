"use client"

import { ScrollReveal } from "@/components/scroll-reveal"

const whitepapers = [
  {
    title: "Quantitative Approaches to Indian Market Microstructure",
    description:
      "A comprehensive analysis of order flow dynamics, price discovery mechanisms, and execution optimization in NSE and BSE.",
    pages: 47,
    year: 2024,
  },
  {
    title: "Factor Investing in Emerging Markets: The Indian Context",
    description:
      "Adaptation of global factor frameworks for Indian equities, with original research on local market inefficiencies.",
    pages: 62,
    year: 2023,
  },
  {
    title: "Risk Management Frameworks for Concentrated Portfolios",
    description: "Multi-layered approach to risk control when holding conviction positions in volatile markets.",
    pages: 35,
    year: 2023,
  },
  {
    title: "The Patience Premium: Long-Horizon Investing in India",
    description: "Empirical analysis of holding period returns and the compounding advantage of patient capital.",
    pages: 41,
    year: 2022,
  },
]

export function Whitepapers() {
  return (
    <section className="py-32 bg-[#1A1A1A] border-t border-[#333333]/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-[#D9A441] text-xs font-light tracking-[0.3em] uppercase mb-4">In-Depth Research</p>
            <h2 className="text-3xl md:text-4xl font-extralight text-[#E0E0E0] tracking-wide">Whitepapers</h2>
            <p className="text-[#888888] text-sm font-light mt-4 max-w-lg mx-auto">
              Detailed research documents available for institutional partners
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6">
          {whitepapers.map((paper, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <article className="group p-8 border border-[#333333]/50 bg-[#222222]/20 hover:border-[#D9A441]/30 transition-all duration-500 cursor-pointer h-full">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-[#D9A441] text-xs font-light tracking-[0.15em] uppercase">{paper.year}</span>
                  <span className="text-[#666666] text-xs font-light">{paper.pages} pages</span>
                </div>

                <h3 className="text-xl font-light text-[#E0E0E0] mb-4 group-hover:text-[#D9A441] transition-colors duration-300">
                  {paper.title}
                </h3>

                <p className="text-[#888888] text-sm font-light leading-relaxed mb-6">{paper.description}</p>

                <div className="flex items-center justify-between pt-4 border-t border-[#333333]/50">
                  <span className="text-[#888888] text-xs font-light tracking-[0.1em] uppercase">PDF Document</span>
                  <div className="flex items-center gap-2 text-[#888888] text-xs font-light group-hover:text-[#D9A441] transition-colors duration-300">
                    Request Access
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1}
                        d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
