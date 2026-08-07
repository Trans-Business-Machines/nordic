"use client"

import { createContext, useContext, useState } from "react"

export type Currency = "USD" | "KES"

interface CurrencyContextValue {
  currency: Currency
  setCurrency: (currency: Currency) => void
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null)

const STORAGE_KEY = "preferred-currency"

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  
  const [currency, setCurrencyState] = useState<Currency>(() => {
    if (typeof window === "undefined") return "USD"
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored === "USD" || stored === "KES" ? stored : "USD"
  })

  const setCurrency = (value: Currency) => {
    setCurrencyState(value)
    localStorage.setItem(STORAGE_KEY, value)
  }

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency }}>
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrencyContext() {
  const context = useContext(CurrencyContext)

  if (!context) {
    throw new Error("useCurrencyContext must be used within a CurrencyProvider")
  }

  return context
}
