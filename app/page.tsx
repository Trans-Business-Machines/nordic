import { Suspense } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ListingsSection } from "@/components/listings-section"
import { ListingsSkeleton } from "@/components/listings-skeleton"
import { ContactSection } from "@/components/contact-section"
import { HouseRulesSection } from "@/components/house-rules-section"
import { LocationSection } from "@/components/maps-section"
import { AttractionsSection } from "@/components/attractions-section"
import { WhatsappFloatingButton } from "@/components/whatsapp-floating-button"

export default function LandingPage() {
  return (
    <section className="flex flex-col">
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <LocationSection />
        <HouseRulesSection />
        <Suspense fallback={<ListingsSkeleton />}>
          <ListingsSection />
        </Suspense>
        <ContactSection />
        <AttractionsSection />
      </main>

      <Footer />
      <WhatsappFloatingButton />
    </section>
  )
}
