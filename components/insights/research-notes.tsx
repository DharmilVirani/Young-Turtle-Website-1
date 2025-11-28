"use client"

import { useState } from "react"
import { ScrollReveal } from "@/components/scroll-reveal"

const categories = ["All", "Market Depth", "Microstructure", "Behavioral", "Backtesting", "Risk Models"]

const notes = [
  {
    category: "Market Depth",
    title: "Understanding Liquidity Dynamics in Indian Mid-Caps",
    excerpt: "An analysis of order book depth patterns and their implications for position sizing.",
    date: "Nov 2024",
    featured: true,
  },
  {
    category: "Microstructure",
    title: "Price Discovery in Pre-Open Sessions",
    excerpt: "How information gets incorporated into prices during the pre-market auction.",
    date: "Oct 2024",
    featured: false,
  },
  {
    category: "Behavioral",
    title: "Retail Flow and Momentum Signals",
    excerpt: "Correlations between retail trading patterns and short-term price movements.",
    date: "Oct 2024",
    featured: true,
  },
  {
    category: "Backtesting",
    title: "Avoiding Lookahead Bias in Factor Models",
    excerpt: "Common pitfalls in backtesting and how to design robust validation frameworks.",
    date: "Sep 2024",
    featured: false,
  },
  {
    category: "Risk Models",
    title: "Tail Risk in Concentrated Portfolios",
    excerpt: "Modeling extreme events when correlation assumptions break down.",
    date: "Sep 2024",
    featured: false,
  },
  {
    category: "Market Depth",
    title: "Intraday Volatility Patterns: A Statistical Study",
    excerpt: "Identifying predictable volatility regimes within the trading day.",
    date: "Aug 2024",
    featured: true,
  },
  {
    category: "Microstructure",
    title: "Impact Cost Analysis for Systematic Strategies",
    excerpt: "Estimating and minimizing market impact in algorithmic execution.",
    date: "Aug 2024",
    featured: false,
  },
  {
    category: "Behavioral",
    title: "Earnings Season Anomalies",
    excerpt: "Systematic patterns around corporate results announcements.",
    date: "Jul 2024",
    featured: false,
  },
]

export function ResearchNotes() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredNotes = activeCategory === "All" ? notes : notes.filter((note) => note.category === activeCategory)

  return (
    <section className="py-32 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-[#D9A441] text-xs font-light tracking-[0.3em] uppercase mb-4">Library</p>
            <h2 className="text-3xl md:text-4xl font-extralight text-[#E0E0E0] tracking-wide">Research Notes</h2>
          </div>
        </ScrollReveal>

        {/* Category Filter */}
        <ScrollReveal delay={100}>
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs font-light tracking-[0.15em] uppercase transition-all duration-300 ${
                  activeCategory === category
                    ? "text-[#E0E0E0] border-b border-[#D9A441]"
                    : "text-[#888888] hover:text-[#E0E0E0]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredNotes.map((note, index) => (
            <ScrollReveal key={`${note.title}-${index}`} delay={index * 50}>
              <article
                className={`break-inside-avoid group p-6 border border-[#333333]/50 bg-[#222222]/20 hover:border-[#D9A441]/30 transition-all duration-500 cursor-pointer ${
                  note.featured ? "pb-8" : ""
                }`}
              >
                {/* Category & Date */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[#D9A441] text-xs font-light tracking-[0.15em] uppercase">{note.category}</span>
                  <span className="text-[#666666] text-xs font-light">{note.date}</span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-light text-[#E0E0E0] mb-3 group-hover:text-[#D9A441] transition-colors duration-300">
                  {note.title}
                </h3>

                {/* Excerpt */}
                <p className="text-[#888888] text-sm font-light leading-relaxed">{note.excerpt}</p>

                {/* Featured indicator */}
                {note.featured && (
                  <div className="mt-6 pt-4 border-t border-[#333333]/50">
                    <span className="text-[#888888] text-xs font-light tracking-[0.15em] uppercase flex items-center gap-2">
                      <span className="w-2 h-2 bg-[#D9A441] rounded-full opacity-60" />
                      Featured Analysis
                    </span>
                  </div>
                )}

                {/* Hover underline */}
                <div className="mt-4 w-0 h-px bg-[#D9A441] group-hover:w-full transition-all duration-500" />
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
