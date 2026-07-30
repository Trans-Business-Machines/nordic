import { AgentCard } from "@/components/agent-card"
import type { AgentType } from "@/lib/types"
import { ScrollReveal } from "@/components/scroll-reveal"

const agents: AgentType[] = [
  {
    name: "Lucy",
    email: "office@hewachiholdings.com",
    phone: "+254 794 905 967",
    imageURL: undefined,
  },

  {
    name: "Mary",
    email: "mary.mukabi2014@gmail.com",
    phone: "+254 711 810 573",
    imageURL: undefined,
  },
]

export function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-porcelain px-4 pb-20 md:px-16 dark:bg-navy-azul"
    >
      <ScrollReveal delay={450} className="space-y-18">
        <div className="text-center">
          <h3 className="mb-2 text-xl font-semibold text-charcoal dark:text-white">
            Talk to our Booking Agents
          </h3>
          <p className="text-sm text-charcoal-light dark:text-porcelain">
            Our dedicated agents are ready to help you find your perfect Nordic
            home.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 md:gap-10">
          {agents.map((agent, index) => (
            <AgentCard key={index} agent={agent} />
          ))}
        </div>
      </ScrollReveal>
    </section>
  )
}
