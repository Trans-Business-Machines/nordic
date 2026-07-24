import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function LandingPage() {
  return (
    <section className="flex flex-col min-h-svh">
      <Navbar />

      <main className="flex-1"></main>

      <Footer />
    </section>
  )
}
