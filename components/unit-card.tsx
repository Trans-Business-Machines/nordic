import { Bed, Bath, Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import { Pill } from "@/components/pill"
import type { Unit, Pricing } from "@/lib/types"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import {
  getDurationLabel,
  calculateTotalWithVAT,
  formatPrice,
} from "@/lib/utils"
import { UnitBadge } from "@/components/unit-badge"

export function UnitCard({ unit }: { unit: Unit }) {
  const images = unit.media

  return (
    <Card className="mt-0 gap-1 pt-0 shadow-lg dark:bg-carbon/70">
      <Carousel className="group relative" opts={{ loop: true }}>
        <CarouselContent>
          {images.map((image, idx) => (
            <CarouselItem key={image.id}>
              <div className="relative h-64 w-full">
                <Image
                  src={image.filePath}
                  alt={`Unit ${unit.name} image ${idx}`}
                  fill
                  sizes="(max-width: 768px) 100vw"
                  className="object-cover"
                  loading="eager"
                />
                <UnitBadge status={unit.status} />
                <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious className="absolute left-4 border-transparent bg-porcelain text-carbon opacity-0 shadow-md transition-opacity duration-300 group-hover:opacity-100" />

        <CarouselNext className="absolute right-4 border-transparent bg-porcelain text-carbon opacity-0 shadow-md transition-opacity duration-300 group-hover:opacity-100" />
      </Carousel>

      <CardContent>
        <div className="mt-4 space-y-3">
          <h3 className="text-xl text-charcoal dark:text-porcelain">
            {unit.name}
          </h3>

          <article className="grid grid-cols-2 gap-4">
            {unit.pricing.map((tier) => (
              <UnitPrice key={tier.duration} tier={tier} />
            ))}
          </article>

          <article className="grid grid-cols-2 gap-x-2 gap-y-4 md:w-9/12">
            <Pill icon={Bed} label={unit.type} />
            <Pill
              icon={Bath}
              label={
                unit.bathrooms === 1
                  ? `${unit.bathrooms} bathroom`
                  : `${unit.bathrooms} bathrooms`
              }
            />
            <Pill icon={Users} label={`${unit.maxGuests} people`} />
          </article>
        </div>
      </CardContent>
    </Card>
  )
}

function UnitPrice({ tier }: { tier: Pricing }) {
  const total = calculateTotalWithVAT(tier.price)
  const hasDiscount = tier.discountRate != null && tier.discountRate > 0
  const discountedTotal =
    tier.discountRate != null && tier.discountRate > 0
      ? calculateTotalWithVAT(tier.price * (1 - tier.discountRate))
      : total

  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-xs text-charcoal-light capitalize dark:text-white/60">
        {getDurationLabel(tier.duration)}
      </span>

      <div className="flex flex-wrap items-center gap-2">
        {hasDiscount && (
          <span className="text-xs text-charcoal-light/70 line-through dark:text-white/40">
            {formatPrice(total)}
          </span>
        )}
        <span className="font-medium text-charcoal dark:text-white">
          {formatPrice(discountedTotal)}
        </span>
      </div>
    </div>
  )
}
