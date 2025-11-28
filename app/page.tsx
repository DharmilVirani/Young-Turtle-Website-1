import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { HomeHero } from "@/components/home/hero"
import { MetricsBar } from "@/components/home/metrics-bar"
import { ParallaxSection } from "@/components/home/parallax-section"
import { ResearchTimeline } from "@/components/home/research-timeline"
import { ClimbSection } from "@/components/home/climb-section"
import { PhilosophyPreview } from "@/components/home/philosophy-preview"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#1A1A1A]">
      <Navigation />
      <HomeHero />
      <MetricsBar />
      <ParallaxSection />
      <ResearchTimeline />
      <ClimbSection />
      <PhilosophyPreview />
      <Footer />
    </main>
  )
}
