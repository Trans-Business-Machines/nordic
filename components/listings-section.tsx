"use client"

import { useState } from "react"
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
import { useCurrency } from "@/hooks/useCurrency"
import type { Currency } from "@/components/providers/currency-provider"

export function ListingsSection() {
  const [type, setType] = useState("all")
  const [sort, setSort] = useState("")
  const { currency, setCurrency } = useCurrency()

  return (
    <section
      id="listings"
      className="bg-porcelain px-4 pt-4 pb-16 md:px-16 dark:bg-navy-azul"
    >
      <ScrollReveal delay={300}>
        <article className="flex flex-col items-start gap-4 md:flex-row md:justify-between">
          <div className="space-y-2 md:space-y-4">
            <p className="font-inter text-sm font-medium tracking-wider text-iron uppercase dark:text-white">
              Featured Listings
            </p>
            <h3 className="text-xl font-bold text-charcoal dark:text-white">
              Discover your next home
            </h3>
          </div>

          <div className="flex w-full  md:w-fit flex-col md:flex-row gap-4">
            <Tabs value={type} onValueChange={setType}>
              <TabsList variant="line">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="1 bedroom">1 Bedroom</TabsTrigger>
                <TabsTrigger value="2 bedroom">2 Bedroom</TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="flex w-full gap-3 items-end">
              <Select value={sort} onValueChange={setSort}>
                <SelectTrigger className="flex-1 border-none">
                  <SelectValue placeholder="Sort by price:" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">Default</SelectItem>
                  <SelectItem value="price_asc">Ascending</SelectItem>
                  <SelectItem value="price_desc">Descending</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={currency}
                onValueChange={(value) => setCurrency(value as Currency)}
              >
                <SelectTrigger className="flex-1 border-none">
                  <SelectValue placeholder="Choose currency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD ($)</SelectItem>
                  <SelectItem value="KES">KES (KSh)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </article>

        <UnitCards filters={{ type, sort }} />
      </ScrollReveal>
    </section>
  )
}
