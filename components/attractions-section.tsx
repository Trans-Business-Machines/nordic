import { ScrollReveal } from "@/components/scroll-reveal"
import { AttractionCard } from "@/components/attraction-card"
import { attractions } from "@/lib/utils"

export function AttractionsSection() {
  return (
    <section
      id="local-attractions"
      className="bg-porcelain px-4 pt-4 pb-16 md:px-16 dark:bg-navy-azul"
    >
      <ScrollReveal delay={130}>
        <div className="mb-10 space-y-2 md:space-y-4">
          <p className="font-inter text-sm font-medium tracking-wider text-iron uppercase dark:text-white">
            Explore the Best of Karen
          </p>
          <h3 className="text-xl font-bold text-charcoal dark:text-white">
            Famous Karen Attractions include
          </h3>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {attractions.map((details, index) => (
            <AttractionCard key={index} details={details} />
          ))}
        </div>
      </ScrollReveal>
    </section>
  )
}
