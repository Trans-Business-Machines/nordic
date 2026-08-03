import { Pill } from "@/components/pill"
import {
  Utensils,
  SquareParking,
  BrushCleaning,
  Coffee,
  WashingMachine,
  WavesVertical,
  Ham,
} from "lucide-react"
import { UnitCarouselImages } from "@/components/unit-carousel"
import { ScrollReveal } from "@/components/scroll-reveal"
import type { PillProps } from "@/lib/types"

const amenities: PillProps[] = [
  {
    icon: Utensils,
    label: "Restaurant",
  },
  {
    icon: Coffee,
    label: "Coffee Shop",
  },
  {
    icon: Ham,
    label: "BBQ Shop",
  },
  {
    icon: SquareParking,
    label: "Basement Parking",
  },
  {
    icon: BrushCleaning,
    label: "House Keeping",
  },
  {
    icon: WashingMachine,
    label: "Laundry",
  },
  {
    icon: WavesVertical,
    label: "Massage room",
  },
]

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-porcelain px-4 py-16 md:px-16 dark:bg-navy-azul"
    >
      {/*About section*/}
      <ScrollReveal delay={100} className="grid gap-10 md:grid-cols-2">
        <div>
          <p className="mb-6 font-inter text-sm font-medium tracking-wider text-iron uppercase dark:text-white">
            overview
          </p>

          <article className="mb-12 space-y-6">
            <h3 className="text-xl font-bold text-charcoal dark:text-white">
              Modern Living at Karen Road
            </h3>

            <p className="w-4/5 max-w-md text-base text-charcoal-light dark:text-white">
              The Nordic Loft Apartments are located at Karen Rd. Our residence
              offers a blend of luxury and comfort with fully furnished
              apartments designed for the modern professional.
            </p>
          </article>

          <article>
            <p className="mb-6 tracking-wide text-charcoal uppercase dark:text-white">
              Included amenities
            </p>

            <div className="grid grid-cols-2 gap-x-2 gap-y-4 md:w-9/12">
              {amenities.map((amenity, idx) => (
                <Pill key={idx} icon={amenity.icon} label={amenity.label} />
              ))}
            </div>

            <p className="mt-7 border-l-2 border-[#546E7A] bg-charcoal/10 py-1.5 pl-4 text-sm text-slate-800 italic dark:text-porcelain/80">
              All apartments are premium furnished units.
            </p>
          </article>
        </div>

        {/*Carousel Images goes here*/}
        <UnitCarouselImages />
      </ScrollReveal>
    </section>
  )
}
