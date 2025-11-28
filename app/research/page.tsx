import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ResearchHero } from "@/components/research/hero"
import { ResearchPillars } from "@/components/research/pillars"
import { ModelFlowchart } from "@/components/research/model-flowchart"
import { AnimatedCharts } from "@/components/research/animated-charts"
import { InsideTheLab } from "@/components/research/inside-the-lab"
import { ResearchApproach } from "@/components/research/research-approach"

export default function ResearchPage() {
  return (
    <main className="min-h-screen bg-[#1A1A1A]">
      <Navigation />
      <ResearchHero />
      <ResearchPillars />
      <ModelFlowchart />
      <AnimatedCharts />
      <InsideTheLab />
      <ResearchApproach />
      <Footer />
    </main>
  )
}
