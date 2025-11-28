import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PhilosophyHero } from "@/components/philosophy/hero"
import { FiveTruths } from "@/components/philosophy/five-truths"
import { QuoteWalls } from "@/components/philosophy/quote-walls"
import { DualImagery } from "@/components/philosophy/dual-imagery"
import { AscentEssay } from "@/components/philosophy/ascent-essay"
import { PhilosophyClosing } from "@/components/philosophy/closing"

export default function PhilosophyPage() {
  return (
    <main className="min-h-screen bg-[#1A1A1A]">
      <Navigation />
      <PhilosophyHero />
      <FiveTruths />
      <QuoteWalls />
      <DualImagery />
      <AscentEssay />
      <PhilosophyClosing />
      <Footer />
    </main>
  )
}
