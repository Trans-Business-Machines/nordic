import Image from "next/image"
import { Bed, Bath, Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Pill } from "@/components/pill"
import type { Unit, Pricing } from "@/lib/types"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { getDurationLabel } from "@/lib/utils"
import { useCurrency } from "@/hooks/useCurrency"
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

          <article className="grid grid-cols-3 gap-0">
            {unit.pricing.map((tier) => (
              <UnitPrice key={tier.duration} tier={tier} />
            ))}
          </article>

          <article className="flex flex-wrap gap-4 pt-4 md:w-12/12">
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
            {unit.bedrooms === 1 && (
              <Pill icon={Bath} label="1 guest bathroom" />
            )}
          </article>
        </div>
      </CardContent>
    </Card>
  )
}

function UnitPrice({ tier }: { tier: Pricing }) {
  const { formatPrice, formatDiscountedPrice } = useCurrency()
  const hasDiscount = tier.discountRate != null && tier.discountRate > 0

  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-sm text-charcoal-light capitalize dark:text-white/60">
        {getDurationLabel(tier.duration)}
      </span>

      <div className="flex flex-wrap items-center gap-2">
        {hasDiscount && (
          <span className="text-sm text-charcoal-light/70 line-through dark:text-white/40">
            {formatPrice(tier.price)}
          </span>
        )}
        <span className="font-medium text-charcoal dark:text-white">
          {hasDiscount
            ? formatDiscountedPrice(tier.price, tier.discountRate!)
            : formatPrice(tier.price)}
        </span>
      </div>
    </div>
  )
}
