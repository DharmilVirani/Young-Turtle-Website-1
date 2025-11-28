"use client"

import { useState } from "react"
import { ScrollReveal } from "@/components/scroll-reveal"

const flowSteps = [
  {
    id: "data",
    title: "Data Collection",
    description: "Raw market data, alternative data sources, and proprietary datasets are aggregated and timestamped.",
    details: ["Price & Volume Data", "Order Flow Metrics", "Alternative Data Sources", "Macro Indicators"],
  },
  {
    id: "preprocess",
    title: "Preprocessing",
    description: "Data cleaning, normalization, and feature engineering prepare inputs for model consumption.",
    details: ["Outlier Detection", "Missing Value Handling", "Feature Scaling", "Temporal Alignment"],
  },
  {
    id: "signal",
    title: "Signal Isolation",
    description: "Proprietary algorithms separate meaningful patterns from market noise.",
    details: ["Statistical Filtering", "Regime Detection", "Cross-Validation", "Signal Strength Scoring"],
  },
  {
    id: "hypothesis",
    title: "Hypothesis Testing",
    description: "Rigorous statistical testing validates or refutes each signal hypothesis.",
    details: ["Null Hypothesis Design", "Multiple Testing Correction", "Effect Size Analysis", "Confidence Intervals"],
  },
  {
    id: "backtest",
    title: "Backtesting",
    description: "Historical simulation across multiple market regimes validates strategy performance.",
    details: ["Walk-Forward Analysis", "Out-of-Sample Testing", "Transaction Cost Modeling", "Regime Stress Tests"],
  },
  {
    id: "risk",
    title: "Risk Simulation",
    description: "Monte Carlo simulations and stress tests quantify downside scenarios.",
    details: ["VaR Calculations", "Tail Risk Analysis", "Correlation Stress", "Liquidity Scenarios"],
  },
  {
    id: "deploy",
    title: "Deployment Checks",
    description: "Final validation ensures strategy is production-ready with appropriate safeguards.",
    details: ["Code Review", "Paper Trading", "Limit Checks", "Monitoring Setup"],
  },
]

export function ModelFlowchart() {
  const [expandedStep, setExpandedStep] = useState<string | null>(null)

  return (
    <section className="py-32 bg-[#1A1A1A] border-t border-[#333333]/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <ScrollReveal>
          <div className="text-center mb-20">
            <p className="text-[#D9A441] text-xs font-light tracking-[0.3em] uppercase mb-4">Methodology</p>
            <h2 className="text-3xl md:text-4xl font-extralight text-[#E0E0E0] tracking-wide mb-4">
              Interactive Model Flowchart
            </h2>
            <p className="text-[#888888] text-sm font-light">Click any step to explore details</p>
          </div>
        </ScrollReveal>

        {/* Flowchart */}
        <div className="relative max-w-4xl mx-auto">
          {/* Connecting Line */}
          <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#333333] via-[#D9A441]/30 to-[#333333] lg:-translate-x-px" />

          <div className="space-y-8">
            {flowSteps.map((step, index) => (
              <ScrollReveal key={step.id} delay={index * 100}>
                <div
                  className={`relative flex items-start gap-6 lg:gap-12 cursor-pointer group ${
                    index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                  onClick={() => setExpandedStep(expandedStep === step.id ? null : step.id)}
                >
                  {/* Timeline Node */}
                  <div className="absolute left-8 lg:left-1/2 -translate-x-1/2 z-10">
                    <div
                      className={`w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                        expandedStep === step.id
                          ? "border-[#D9A441] bg-[#D9A441]"
                          : "border-[#D9A441] bg-[#1A1A1A] group-hover:bg-[#D9A441]/30"
                      }`}
                    />
                  </div>

                  {/* Content Card */}
                  <div className={`flex-1 ml-16 lg:ml-0 ${index % 2 === 0 ? "lg:pr-20" : "lg:pl-20"}`}>
                    <div
                      className={`p-6 border border-[#333333]/50 bg-[#222222]/30 transition-all duration-300 ${
                        expandedStep === step.id ? "border-[#D9A441]/50" : "hover:border-[#D9A441]/30"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[#D9A441] text-xs font-light tracking-[0.2em]">0{index + 1}</span>
                        <svg
                          className={`w-4 h-4 text-[#888888] transition-transform duration-300 ${
                            expandedStep === step.id ? "rotate-180" : ""
                          }`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>

                      <h3 className="text-xl font-light text-[#E0E0E0] mb-2">{step.title}</h3>

                      <p className="text-[#888888] text-sm font-light">{step.description}</p>

                      {/* Expanded Details */}
                      <div
                        className={`overflow-hidden transition-all duration-500 ${
                          expandedStep === step.id ? "max-h-48 mt-4 pt-4 border-t border-[#333333]/50" : "max-h-0"
                        }`}
                      >
                        <div className="grid grid-cols-2 gap-2">
                          {step.details.map((detail, i) => (
                            <div key={i} className="flex items-center gap-2">
                              <div className="w-1 h-1 bg-[#D9A441]" />
                              <span className="text-[#888888] text-xs font-light">{detail}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className="hidden lg:block flex-1" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
