import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AboutHero } from "@/components/about/hero"
import { FirmEthos } from "@/components/about/firm-ethos"
import { JourneyMap } from "@/components/about/journey-map"
import { WhyTurtle } from "@/components/about/why-turtle"
import { PrinciplesCarousel } from "@/components/about/principles-carousel"
import { TeamValues } from "@/components/about/team-values"

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#1A1A1A]">
      <Navigation />
      <AboutHero />
      <FirmEthos />
      <JourneyMap />
      <WhyTurtle />
      <PrinciplesCarousel />
      <TeamValues />
      <Footer />
    </main>
  )
}
