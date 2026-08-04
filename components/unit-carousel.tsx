"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel"
import { cn } from "@/lib/utils"
import { imageURLS } from "@/lib/utils"

export function UnitCarouselImages() {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!api) return

    const onSelect = () => setCurrent(api.selectedScrollSnap())

    onSelect()
    api.on("select", onSelect)

    return () => {
      api.off("select", onSelect)
    }
  }, [api])

  return (
    <div>
      <div className="flex w-full flex-col gap-4">
        <Carousel setApi={setApi} opts={{ loop: true }} className="w-full">
          <CarouselContent>
            {imageURLS.map((src, idx) => (
              <CarouselItem key={idx}>
                <div className="relative aspect-4/3 w-full overflow-hidden rounded-lg">
                  <Image
                    src={src}
                    alt={`Unit image ${idx + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        <div className="flex items-center justify-center gap-2">
          {imageURLS.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Go to slide ${idx + 1}`}
              onClick={() => api?.scrollTo(idx)}
              className={cn(
                "size-2.5 rounded-full transition-all duration-300",
                current === idx
                  ? "scale-125 bg-azul dark:bg-white"
                  : "bg-charcoal/30 hover:bg-charcoal/50 dark:bg-white/30 dark:hover:bg-white/50"
              )}
            />
          ))}
        </div>
      </div>

      <p className="mt-5 text-center text-md text-charcoal/70 dark:text-white/70">
        Use the dots above to move the carousel and see additional images.
      </p>
    </div>
  )
}
