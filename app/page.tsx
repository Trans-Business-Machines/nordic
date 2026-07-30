import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ListingsSection } from "@/components/listings-section"
import { ContactSection } from "@/components/contact-section"

export default function LandingPage() {
  return (
    <section className="flex flex-col">
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <ListingsSection />
        <ContactSection />
      </main>

      <Footer />
    </section>
  )
}
