import { Badge } from "@/components/ui/badge"
import type { UnitStatus } from "@/lib/types"

const statusColors: Record<UnitStatus, string> = {
  available: "var(--chart-3)",
  occupied: "var(--crimson-red)",
  booked: "var(--princeton-orange)",
  maintenance: "var(--blueberry)",
  reserved: "var(--primary)",
}

export function UnitBadge({ status }: { status: UnitStatus }) {
  return (
    <Badge
      className="absolute top-4 left-4 z-10 border-0 text-white capitalize shadow-md"
      style={{ backgroundColor: statusColors[status] }}
    >
      {status}
    </Badge>
  )
}
