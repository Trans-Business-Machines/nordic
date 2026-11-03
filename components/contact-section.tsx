import { AgentCard } from "@/components/agent-card"
import { ScrollReveal } from "@/components/scroll-reveal"
import { WhatsappCTA } from "@/components/whatsapp-cta"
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

        <div className="space-y-4 md:space-y-10">
          <WhatsappCTA />

          <div className="grid gap-4 md:grid-cols-2 md:gap-10">
            {agents.map((agent, index) => (
              <AgentCard key={index} agent={agent} />
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}
