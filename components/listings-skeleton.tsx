import { Card, CardContent } from "@/components/ui/card"

function ShimmerBlock({ className }: { className?: string }) {
  return (
    <div
      className={`animate-shimmer rounded-md bg-charcoal/10 dark:bg-white/10 ${className ?? ""}`}
    />
  )
}

function UnitCardSkeleton() {
  return (
    <Card className="mt-0 gap-1 pt-0 shadow-lg dark:bg-carbon/70">
      {/* Image placeholder */}
      <ShimmerBlock className="h-64 w-full rounded-b-none" />

      <CardContent>
        <div className="mt-4 space-y-3">
          {/* Title */}
          <ShimmerBlock className="h-6 w-3/5" />

          {/* Pricing grid */}
          <div className="grid grid-cols-2 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex flex-col gap-1.5">
                <ShimmerBlock className="h-3 w-16" />
                <ShimmerBlock className="h-4 w-24" />
              </div>
            ))}
          </div>

          {/* Pills */}
          <div className="grid grid-cols-2 gap-x-2 gap-y-4 md:w-9/12">
            {Array.from({ length: 3 }).map((_, i) => (
              <ShimmerBlock key={i} className="h-8 w-28 rounded-full" />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function ListingsSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="mt-8 grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3 lg:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <UnitCardSkeleton key={i} />
      ))}
    </div>
  )
}