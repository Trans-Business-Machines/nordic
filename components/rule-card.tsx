import type { HouseRule } from "@/lib/types"

export function RuleCard({ rule }: { rule: HouseRule }) {
  const Icon = rule.icon

  return (
    <article className="flex gap-4">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-charcoal/10 dark:bg-white/10">
        <Icon className="size-5 text-charcoal dark:text-white" />
      </div>

      <div className="space-y-1">
        <h4 className="text-sm font-bold tracking-wide text-charcoal uppercase dark:text-white">
          {rule.title}
        </h4>
        <p className="text-sm leading-relaxed text-charcoal-light dark:text-white/70">
          {rule.description}
        </p>
      </div>
    </article>
  )
}
