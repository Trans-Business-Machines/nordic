import { useCurrencyContext } from "@/components/providers/currency-provider"

const USD_TO_KES_RATE = Number(process.env.NEXT_PUBLIC_USD_TO_KES_RATE ?? 130)

export function useCurrency() {
  const { currency, setCurrency } = useCurrencyContext()

  const rate = currency === "KES" ? 1 : 1 / USD_TO_KES_RATE

  const convert = (amountInKES: number): number => {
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

    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(convert(amount))
  }

  // Format a raw price (no discount)
  const formatPrice = (amountInKES: number): string => {
    return format(amountInKES)
  }

  // Apply discount, then format
  const formatDiscountedPrice = (
    amountInKES: number,
    discountRate: number
  ): string => {
    const discounted = amountInKES * (1 - discountRate)
    return format(discounted)
  }

  return {
    currency,
    setCurrency,
    rate,
    convert,
    formatPrice,
    formatDiscountedPrice,
  }
}