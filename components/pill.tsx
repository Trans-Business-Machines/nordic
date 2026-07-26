import type { PillProps } from "@/lib/types"

export function Pill({ icon: Icon, label }: PillProps) {
  return (
    <div className="flex items-center gap-2 rounded-full border border-charcoal py-1.5 pl-4 shadow-md shadow-charcoal/20 dark:border-white">
      <Icon className="size-4 font-bold text-charcoal-light dark:text-white" />
      <span className="text-sm text-charcoal-light capitalize dark:text-white">
        {label}
      </span>
    </div>
  )
}
