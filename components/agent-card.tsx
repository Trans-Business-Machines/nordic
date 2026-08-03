import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Mail, Phone } from "lucide-react"
import { getInitials } from "@/lib/utils"
import type { AgentType } from "@/lib/types"

export function AgentCard({ agent }: { agent: AgentType }) {
  return (
    <Card className="rounded-md border-carbon/40 bg-[#fdfdfd] shadow-md dark:bg-carbon/70">
      <CardContent className="flex items-center gap-6">
        <Avatar size="lg">
          {<AvatarImage src={agent.imageURL}/>}
          <AvatarFallback className="text-carbon dark:text-white font-bold">
            {getInitials(agent.name)}
          </AvatarFallback>
        </Avatar>

        <article>
          <h4 className="mb-8 text-lg font-semibold text-carbon dark:text-porcelain">
            {agent.name}
          </h4>

          <div className="space-x-3">
            <div className="flex items-center gap-4">
              <Mail className="size-4 font-bold text-charcoal-light dark:text-white" />
              <span className="text-md text-charcoal-light dark:text-white">
                {agent.email}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <Phone className="size-4 font-bold text-charcoal-light dark:text-white" />
              <span className="text-md text-charcoal-light capitalize dark:text-white">
                {agent.phone}
              </span>
            </div>
          </div>
        </article>
      </CardContent>
    </Card>
  )
}
