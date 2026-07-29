"use client"

import { useUnits, type UnitFilters } from "@/hooks/useUnits"
import { Card, CardContent } from "@/components/ui/card"
import { TriangleAlert } from "lucide-react"
import { ListingsSkeleton } from "@/components/listings-skeleton"
import { UnitCard } from "@/components/unit-card"

export function UnitCards({ filters }: { filters: UnitFilters }) {
  const { units, isLoading } = useUnits(filters)

  if (isLoading) {
    return <ListingsSkeleton />
  }

  if (!units || units.length === 0) {
    return (
      <Card className="mt-8">
        <CardContent className="flex flex-col items-center justify-center gap-4 py-12 text-center">
          <div className="flex size-12 items-center justify-center rounded-full bg-orange-600/10 dark:bg-orange-500/15">
            <TriangleAlert className="size-5 text-orange-600 dark:text-orange-400" />
          </div>
          <p className="text-orange-600 dark:text-orange-400">
            No units found for this property.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="mt-8 grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3 lg:gap-8">
      {units.map((unit) => (
        <UnitCard key={unit.id} unit={unit} />
      ))}
    </div>
  )
}
