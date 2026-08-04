import type { PillProps } from "@/lib/types"

export function Pill({ icon: Icon, label }: PillProps) {
  return (
    <div className="shrink-0 flex w-fit items-center gap-2 rounded-full border border-charcoal py-1.5 px-4 shadow-md shadow-charcoal/20 dark:border-white">
      <Icon className="size-4 font-bold text-charcoal-light dark:text-white" />
      <p className="text-sm text-charcoal-light capitalize dark:text-white whitespace-nowrap">
        {label}
      </p>
    </div>
  )
}
