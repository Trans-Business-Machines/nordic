import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { HeroBackground } from "@/components/hero-background"

export function HeroSection() {
  return (
    <div
      id="home"
      className="relative isolate flex h-[calc(100dvh-var(--header-height))] items-center overflow-hidden"
    >
      <HeroBackground />
      <div className="absolute inset-0 bg-black/60" />

      <article className="relative z-10 flex flex-col gap-4 px-4 py-5 md:px-16">
        <h1 className="text-3xl font-bold text-white capitalize">
          The nordic loft apartments
        </h1>

        <div className="flex flex-col gap-2">
          <p className="w-4/5 max-w-md text-base text-white">
            Experience modern Scandinavian living in the heart of the city.
            Discover bold design, bright spaces, and a lifestyle that feels like
            home.
          </p>
          <Button className="group flex w-52 items-center justify-center rounded-md bg-azul py-5 text-porcelain">
            <span className="text-md">View Listings</span>
            <ArrowRight className="size-4 text-white group-hover:-rotate-45" />
          </Button>
        </div>
      </article>
    </div>
  )
}
