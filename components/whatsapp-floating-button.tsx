import Image from "next/image"
import { whatsappURL } from "@/lib/utils"

export function WhatsappFloatingButton() {
  return (
    <a
      href={whatsappURL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full bg-whatsapp py-3 pr-5 pl-4 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2 focus-visible:outline-none md:right-6 md:bottom-6"
    >
      <Image src="/images/whatsapp-white.png" alt="" width={24} height={24} />
      Chat with us
    </a>
  )
}
