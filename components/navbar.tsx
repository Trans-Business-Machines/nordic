"use client"

import { useState } from "react"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggler } from "@/components/theme-toggler"
import { cn, links, whatsappURL } from "@/lib/utils"
import { useActiveSection } from "@/hooks/useActiveSection"

const sectionIds = links.map((link) => link.href)

function WhatsappButton() {
  return (
    <a
      href={whatsappURL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="inline-flex shrink-0 items-center justify-center transition-transform hover:scale-110"
    >
      <Image src="/images/whatsapp.png" alt="" width={28} height={28} />
    </a>
  )
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  const activeId = useActiveSection(sectionIds)

  return (
    <header className="sticky top-0 z-50 h-(--header-height) bg-porcelain px-4 shadow-sm md:px-16 dark:bg-navy-azul">
      <div className="flex h-full items-center justify-between">
        <div>
          <p className="text-base font-bold text-navy-azul uppercase dark:text-white">
            The Nordic loft
          </p>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <WhatsappButton />

          <Button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
            className="flex cursor-pointer items-center justify-center bg-transparent hover:bg-transparent focus:bg-transparent"
          >
            {open ? (
              <X className="size-5 text-navy-azul dark:text-white" />
            ) : (
              <Menu className="size-5 text-navy-azul dark:text-white" />
            )}
          </Button>
        </div>

        <div className="hidden md:flex md:items-center md:gap-6">
          <div className="flex gap-2 first:text-red-700">
            {links.map((link, idx) => (
              <a
                key={idx}
                href={`#${link.href}`}
                className={cn(
                  "inline-block border-b-2 px-3 py-2 font-normal transition-colors",
                  activeId === link.href
                    ? "border-charcoal font-medium text-charcoal dark:border-white dark:text-white"
                    : "border-transparent text-charcoal-light hover:border-charcoal hover:text-charcoal dark:text-white/70 dark:hover:border-white dark:hover:text-white"
                )}
              >
                {link.label}
              </a>
            ))}
          </div>

          <ThemeToggler />

          <WhatsappButton />
        </div>
      </div>

      <div
        className={cn(
          "absolute inset-x-0 top-full grid overflow-hidden bg-porcelain px-4 shadow-sm transition-all duration-300 ease-in-out md:hidden dark:bg-navy-azul",
          open
            ? "grid-rows-[1fr] py-4 opacity-100"
            : "grid-rows-[0fr] py-0 opacity-0"
        )}
      >
        <div className="flex flex-col gap-2 overflow-hidden">
          {links.map((link, idx) => (
            <a
              key={idx}
              onClick={() => setOpen(false)}
              href={`#${link.href}`}
              className={cn(
                "inline-block border-b-2 px-3 py-2 font-normal transition-colors",
                activeId === link.href
                  ? "border-charcoal font-medium text-charcoal dark:border-white dark:text-white"
                  : "border-transparent text-charcoal-light hover:border-charcoal hover:text-charcoal dark:text-white/70 dark:hover:border-white dark:hover:text-white"
              )}
            >
              {link.label}
            </a>
          ))}

          <ThemeToggler />
        </div>
      </div>
    </header>
  )
}
