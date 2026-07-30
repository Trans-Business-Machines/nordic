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

export function ListingsSection() {
  const [type, setType] = useState("all")
  const [sort, setSort] = useState("")

  return (
    <section
      id="listings"
      className="bg-porcelain px-4 pb-20 md:px-16 dark:bg-navy-azul"
    >
      <ScrollReveal delay={300}>
        <article className="flex flex-col items-center md:flex-row md:justify-between">
          <div className="space-x-4">
            <p className="mb-6 font-inter text-sm font-medium tracking-wider text-iron uppercase dark:text-white">
              Featured Listings
            </p>
            <h3 className="text-xl font-bold text-charcoal dark:text-white">
              Discover your next home
            </h3>
          </div>

          <div className="flex gap-4">
            <Tabs value={type} onValueChange={setType}>
              <TabsList variant="line">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="1 bedroom">1 Bedroom</TabsTrigger>
                <TabsTrigger value="2 bedroom">2 Bedroom</TabsTrigger>
              </TabsList>
            </Tabs>

            <Select value={sort} onValueChange={setSort}>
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
