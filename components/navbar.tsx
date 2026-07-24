"use client"

import * as React from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggler } from "@/components/theme-toggler"
import { cn } from "@/lib/utils"

interface NavItem {
  href: string
  label: string
}

const links: NavItem[] = [
  {
    href: "home",
    label: "Home",
  },
  {
    href: "about",
    label: "About",
  },
  {
    href: "listings",
    label: "Listings",
  },
  {
    href: "contact",
    label: "Contact",
  },
]

export function Navbar() {
  const [open, setOpen] = React.useState(false)

  return (
    <header className="bg-porcelain px-4 md:px-16 py-4 dark:bg-navy-azul shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-base font-bold text-navy-azul uppercase dark:text-white">
            The nordic loft
          </p>
        </div>

        <Button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
          className="flex cursor-pointer items-center justify-center bg-transparent hover:bg-transparent focus:bg-transparent md:hidden"
        >
          {open ? (
            <X className="size-5 text-navy-azul dark:text-white" />
          ) : (
            <Menu className="size-5 text-navy-azul dark:text-white" />
          )}
        </Button>

        <div className="hidden md:flex md:items-center md:gap-6">
          <div className="flex gap-2 first:text-charcoal">
            {links.map((link, idx) => (
              <a
                key={idx}
                href="#"
                className="inline-block border-b-2 border-transparent px-3 py-2 font-normal text-charcoal-light transition-colors hover:border-charcoal hover:text-charcoal dark:text-white/70 dark:hover:border-white dark:hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>

          <ThemeToggler />
        </div>
      </div>

      <div
        className={cn(
          "grid transition-all duration-300 ease-in-out md:hidden",
          open ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="flex flex-col gap-2 overflow-hidden">
          {links.map((link, idx) => (
            <a
              key={idx}
              href="#"
              onClick={() => setOpen(false)}
              className="inline-block border-b-2 border-transparent px-3 py-2 font-normal text-charcoal-light transition-colors hover:border-charcoal hover:text-charcoal dark:text-white/70 dark:hover:border-white dark:hover:text-white"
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
