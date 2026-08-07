import useSWR from "swr"
import { useCurrencyContext } from "@/components/providers/currency-provider"

interface ExchangeRateResponse {
  result: string
  base_code: string
  rates: Record<string, number>
}

const API_URL = "https://open.er-api.com/v6/latest/KES"
const VAT_RATE = Number(process.env.NEXT_PUBLIC_VAT_RATE ?? 0.16)

const fetchRates = async (url: string): Promise<ExchangeRateResponse> => {
  const res = await fetch(url)

  if (!res.ok) {
    throw new Error("Failed to fetch exchange rates")
  }

  return res.json()
}

export function useCurrency() {
  const { currency, setCurrency } = useCurrencyContext()

  const { data, error, isLoading } = useSWR(API_URL, fetchRates, {
    dedupingInterval: 1000 * 60 * 60,
    revalidateOnFocus: false,
  })

  const rate = currency === "KES" ? 1 : (data?.rates?.[currency] ?? null)

  const addVAT = (amount: number): number => {
    return amount + Math.round(amount * VAT_RATE)
  }

  const convert = (amountInKES: number): number => {
    if (!rate) return amountInKES
    return amountInKES * rate
  }

  const format = (amount: number): string => {
    if (currency === "KES") {
      return new Intl.NumberFormat("en-KE", {
        style: "currency",
        currency: "KES",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(amount)
    }

    if (!rate) {
      return new Intl.NumberFormat("en-KE", {
        style: "currency",
        currency: "KES",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(amount)
    }

    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(convert(amount))
  }

  // Format a raw price (no VAT, no discount)
  const formatPrice = (amountInKES: number): string => {
    return format(amountInKES)
  }

  // Apply VAT then format
  const formatPriceWithVAT = (amountInKES: number): string => {
    return format(addVAT(amountInKES))
  }

  // Apply discount, then VAT, then format
  const formatDiscountedPrice = (
    amountInKES: number,
    discountRate: number
  ): string => {
    const discounted = amountInKES * (1 - discountRate)
    return format(addVAT(discounted))
  }

  return {
    currency,
    setCurrency,
    rate,
    convert,
    addVAT,
    formatPrice,
    formatPriceWithVAT,
    formatDiscountedPrice,
    isLoading,
    error,
  }
}