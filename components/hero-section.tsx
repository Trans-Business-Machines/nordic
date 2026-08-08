import { ArrowRight } from "lucide-react"
import { HeroBackground } from "@/components/hero-background"
import { ScrollReveal } from "@/components/scroll-reveal"

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative isolate flex h-[calc(100dvh-var(--header-height))] items-center overflow-hidden"
    >
      <HeroBackground />
      <div className="absolute inset-0 bg-black/60" />

      <ScrollReveal>
        <article className="relative z-10 flex flex-col gap-4 px-4 py-5 md:px-16">
          <h1 className="text-3xl font-bold text-white capitalize">
            The nordic loft apartments
          </h1>

          <div className="flex flex-col gap-2">
            <p className="w-4/5 max-w-md text-base text-white">
              A home that matches your ambition. Welcome to The Nordic Loft in
              Karen Nairobi. Discover bold design, bright spaces, and a
              lifestyle that feels like home.
            </p>
            <a
              href="#listings"
              className="group inline-flex w-52 items-center justify-center gap-1 rounded-md bg-azul py-3 text-porcelain hover:bg-primary"
            >
              <span className="text-md text-white">View Listings</span>
              <ArrowRight className="size-4 text-white group-hover:-rotate-45" />
            </a>
          </div>
        </article>
      </ScrollReveal>
    </section>
  )
}
