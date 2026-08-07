import { Card, CardContent } from "@/components/ui/card"
import type { AttractionCardProps } from "@/lib/types"
import Image from "next/image"

export function AttractionCard({ details }: { details: AttractionCardProps }) {
  return (
    <Card className="gap-0 overflow-hidden border-carbon/30 pt-0 shadow-sm">
      <div className="relative h-56 w-full">
        <Image
          src={details.image}
          alt={`${details.name}`}
          className="object-cover object-center"
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      <CardContent className="mt-4 space-y-2">
        <h4 className="text-md font-bold tracking-wide text-charcoal uppercase dark:text-white">
          {details.name}
        </h4>
        <p className="text-sm leading-relaxed text-charcoal-light dark:text-white/70">
          {details.description}
        </p>
      </CardContent>
    </Card>
  )
}
