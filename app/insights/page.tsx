import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { InsightsHero } from "@/components/insights/hero"
import { ResearchNotes } from "@/components/insights/research-notes"
import { MonthlySlider } from "@/components/insights/monthly-slider"
import { ObservationTimeline } from "@/components/insights/observation-timeline"
import { Whitepapers } from "@/components/insights/whitepapers"
import { SubscribeSection } from "@/components/insights/subscribe-section"

export default function InsightsPage() {
  return (
    <main className="min-h-screen bg-[#1A1A1A]">
      <Navigation />
      <InsightsHero />
      <ResearchNotes />
      <MonthlySlider />
      <ObservationTimeline />
      <Whitepapers />
      <SubscribeSection />
      <Footer />
    </main>
  )
}
