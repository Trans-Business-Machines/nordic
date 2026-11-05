import { AgentCard } from "@/components/agent-card"
import { ScrollReveal } from "@/components/scroll-reveal"
import type { AgentType } from "@/lib/types"

const agents: AgentType[] = [
  {
    name: "Office",
    email: "office@hewachiholdings.com",
    phone: "+254 208 000 709",
    imageURL: undefined,
  },

  {
    name: "Mary",
    email: "mary.mukabi2014@gmail.com",
    phone: "+254 711 810 573",
    imageURL: undefined,
  },

  {
    name: "Director",
    email: "director@hewachiholdings.com",
    phone: "+254 740 199 330 (WhatsApp)",
    imageURL: undefined,
  },
]

export function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-porcelain px-4 pt-4 pb-16 md:px-16 md:pt-10 dark:bg-navy-azul"
    >
      <ScrollReveal delay={400} className="space-y-18">
        <div className="text-center">
          <h3 className="mb-2 text-xl font-semibold text-charcoal dark:text-white">
            Talk to our Booking Agents
          </h3>
          <p className="text-sm text-charcoal-light dark:text-porcelain">
            Our dedicated agents are ready to help you find your perfect Nordic
            home.
          </p>
        </div>

        <div className="grid gap-4 md:gap-10 lg:grid-cols-2 min-[85rem]:grid-cols-3">
          {agents.map((agent, index) => (
            <AgentCard key={index} agent={agent} />
          ))}
        </div>
      </ScrollReveal>
    </section>
  )
}
