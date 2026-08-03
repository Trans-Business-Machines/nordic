import {
  Clock,
  CigaretteOff,
  PartyPopper,
  VolumeOff,
  UserX,
  Users,
  SprayCan,
  CarFront,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react"
import { RuleCard } from "@/components/rule-card"
import type { HouseRule } from "@/lib/types"
import { ScrollReveal } from "./scroll-reveal"

const rules: HouseRule[] = [
  {
    icon: Clock,
    title: "Check-out Time",
    description:
      "Check-out is by 10:00 AM. Late check-out is available upon request, subject to availability.",
  },
  {
    icon: CigaretteOff,
    title: "No Smoking",
    description:
      "Please no smoking or vaping inside the house. Use the designated smoking area outside.",
  },
  {
    icon: PartyPopper,
    title: "No Parties",
    description:
      "No parties allowed. Drug use and excessive drinking are prohibited.",
  },
  {
    icon: VolumeOff,
    title: "Quiet Hours",
    description:
      "Quiet hours are from 10:00 PM to 7:00 AM. Please be mindful of noise levels especially in outdoor spaces.",
  },
  {
    icon: UserX,
    title: "No Guests",
    description:
      "Only confirmed guests are allowed. Notify the host if you'd like to add any additional guests.",
  },
  {
    icon: Users,
    title: "Neighbors",
    description:
      "Please respect our neighbors by keeping noise levels reasonable and not blocking shared driveways.",
  },
  {
    icon: SprayCan,
    title: "Housekeeping",
    description:
      "Before checking out, notify the Housekeeper 30-45 min prior to visit to verify condition.",
  },
  {
    icon: CarFront,
    title: "Parking Rules",
    description:
      "You may park one car in the basement. Street parking at the front is available at your own risk.",
  },
  {
    icon: ShieldCheck,
    title: "Security",
    description:
      "Please lock all doors and windows when you leave. Alert guards or host of any suspicious activity.",
  },
  {
    icon: TriangleAlert,
    title: "Damage",
    description:
      "Please report any damage or malfunction to the host so we can repair the damaged item promptly.",
  },
]

export function HouseRulesSection() {
  return (
    <section
      id="rules"
      className="bg-porcelain px-4 pt-4 pb-16 md:px-16 dark:bg-navy-azul"
    >
      <ScrollReveal delay={200}>
        <p className="mb-6 font-inter text-sm font-medium tracking-wider text-iron uppercase dark:text-white">
          Guidelines
        </p>

        <h3 className="mb-12 text-xl font-bold text-charcoal dark:text-white">
          House Rules
        </h3>

        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {rules.map((rule) => (
            <RuleCard key={rule.title} rule={rule} />
          ))}
        </div>
      </ScrollReveal>
    </section>
  )
}
