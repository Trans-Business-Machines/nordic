"use client"

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { UnitCards } from "@/components/unit-cards"
import { ScrollReveal } from "@/components/scroll-reveal"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

export function ListingsSection() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const type = searchParams.get("type") || "all"
  const sort = searchParams.get("sort") || ""

  const updateParams = (key: "type" | "sort", value: string) => {
    const params = new URLSearchParams(searchParams)
    const isDefault = key === "type" ? value === "all" : value === ""

    if (isDefault) {
      params.delete(key)
    } else {
      params.set(key, value)
    }

    const query = params.toString()
    const hash = typeof window !== "undefined" ? window.location.hash : ""

    router.replace(`${pathname}${query ? `?${query}` : ""}${hash}`, {
      scroll: false,
    })
  }

  return (
    <section
      id="listings"
      className="bg-porcelain px-4 pt-4 pb-16 md:px-16 dark:bg-navy-azul"
    >
      <ScrollReveal delay={300}>
        <article className="flex flex-col items-start gap-3 md:flex-row md:justify-between md:gap-0">
          <div className="space-y-2 md:space-y-4">
            <p className="font-inter text-sm font-medium tracking-wider text-iron uppercase dark:text-white">
              Featured Listings
            </p>
            <h3 className="text-xl font-bold text-charcoal dark:text-white">
              Discover your next home
            </h3>
          </div>

          <div className="flex gap-4">
            <Tabs
              value={type}
              onValueChange={(value) => updateParams("type", value)}
            >
              <TabsList variant="line">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="1 bedroom">1 Bedroom</TabsTrigger>
                <TabsTrigger value="2 bedroom">2 Bedroom</TabsTrigger>
              </TabsList>
            </Tabs>

            <Select
              value={sort}
              onValueChange={(value) => updateParams("sort", value)}
            >
              <SelectTrigger className="border-none">
                <SelectValue placeholder="Sort by price:" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="default">Default</SelectItem>
                <SelectItem value="price_asc">Ascending</SelectItem>
                <SelectItem value="price_desc">Descending</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </article>

        <UnitCards filters={{ type, sort }} />
      </ScrollReveal>
    </section>
  )
}
