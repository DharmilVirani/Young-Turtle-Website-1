import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ContactHero } from "@/components/contact/hero"
import { LocationMap } from "@/components/contact/location-map"
import { ContactForm } from "@/components/contact/contact-form"
import { CollaborationTypes } from "@/components/contact/collaboration-types"
import { PhilosophyFooter } from "@/components/contact/philosophy-footer"

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#1A1A1A]">
      <Navigation />
      <ContactHero />
      <LocationMap />
      <ContactForm />
      <CollaborationTypes />
      <PhilosophyFooter />
      <Footer />
    </main>
  )
}
