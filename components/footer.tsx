import Image from "next/image"
import { links, whatsappURL } from "@/lib/utils"
import { Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer
      id="footer"
      className="flex flex-col gap-18 border-t border-transparent bg-navy-azul px-4 py-10 text-white md:gap-22 md:px-16 md:py-20 dark:border-white/40 dark:bg-navy-azul"
    >
      <div className="flex flex-col gap-6 md:flex-row md:justify-between md:gap-0">
        <article className="space-y-6">
          <p className="text-lg font-bold text-white uppercase">
            The nordic loft
          </p>

          <div className="space-y-5 text-sm text-white/70 dark:text-white">
            <div className="flex items-center gap-4">
              <Phone className="size-4 text-white/70" />
              <span>Office Number: 020 8000 709</span>
            </div>

            <div className="flex items-center gap-4">
              <Mail className="size-4 text-white/70" />
              <span>Email: office@hewachiholdings.com</span>
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="size-4 text-white/70" />
              <span>Address: P.O. Box 10069 - 00100 Nairobi, Kenya</span>
            </div>
          </div>

          <a
            href={whatsappURL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full border border-white/40 py-2 pr-5 pl-2 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10"
          >
            <Image src="/images/whatsapp.png" alt="" width={28} height={28} />
            <span>WhatsApp us</span>
          </a>
        </article>

        <article className="flex flex-col gap-4 md:w-1/5 md:flex-row md:justify-between md:gap-0">
          <div>
            <p className="text-base font-bold tracking-wide text-white uppercase">
              Links
            </p>

            <ul className="mt-2 flex list-none flex-col gap-1 text-sm">
              {links.map((link, index) => (
                <li key={index}>
                  <a
                    href={`#${link.href}`}
                    className="inline-block w-full py-2 text-white/70 hover:translate-x-4 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-base font-bold tracking-wide text-white uppercase">
              Amenities
            </p>

            <ul className="mt-2 flex list-none flex-col text-sm">
              <li className="inline-flex py-2 text-white/70">Restaurant</li>
              <li className="inline-flex py-2 text-white/70">Laundry</li>
              <li className="inline-flex py-2 text-white/70">BBQ shop</li>
              <li className="inline-flex py-2 text-white/70">Massage room</li>
              <li className="inline-flex py-2 text-white/70">Meeting room</li>
            </ul>
          </div>
        </article>
      </div>

      <div className="border-t border-white/40 pt-4">
        <small className="text-sm text-white/50 uppercase">
          &copy;{new Date().getFullYear()} &nbsp; THE NORDIC LOFT APARTMENTS.
          &nbsp;ALL RIGHTS RESERVED.
        </small>
      </div>
    </footer>
  )
}
