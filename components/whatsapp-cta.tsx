import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { whatsappNumber, whatsappURL } from "@/lib/utils"

export function WhatsappCTA() {
  return (
    <Card className="rounded-md border-carbon/40 bg-[#fdfdfd] shadow-md dark:bg-carbon/70">
      <CardContent className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-6">
          <Image
            src="/images/whatsapp.png"
            alt=""
            width={48}
            height={48}
            className="shrink-0"
          />

          <article>
            <h4 className="mb-1 text-lg font-semibold text-carbon dark:text-porcelain">
              Quickest reply? Chat with us on WhatsApp
            </h4>
            <p className="text-md text-charcoal-light dark:text-white">
              {whatsappNumber}
            </p>
          </article>
        </div>

        <a
          href={whatsappURL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-md bg-whatsapp px-5 py-3 text-sm font-semibold text-carbon transition-opacity hover:opacity-90 md:w-auto"
        >
          Start chat
          <ArrowRight className="size-4" />
        </a>
      </CardContent>
    </Card>
  )
}
