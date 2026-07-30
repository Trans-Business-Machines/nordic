import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { PricingDuration } from "@/lib/types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const KENYA_VAT_RATE = Number(process.env.NEXT_PUBLIC_VAT_RATE ?? 0.16)

export const imageURLS = [
  "/images/hero.png",
  "/images/b2.jpg",
  "/images/b3.jpg",
  "/images/b4.jpg",
  "/images/b5.jpg",
  "/images/b6.jpg",
  "/images/b7.jpg",
  "/images/c1.jpg",
  "/images/c2.jpg",
  "/images/d1.jpg",
  "/images/d2.jpg",
  "/images/d3.jpg",
]



export function getDurationLabel(duration: PricingDuration | string): string {
  const labels: Record<string, string> = {
    one_night: "One Night",
    weekly: "Weekly",
    monthly: "Monthly",
    custom: "Custom",
  };
  return labels[duration] || duration;
}


export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}


// Calculate VAT amount
export function calculateVAT(amount: number): number {
  return Math.round(amount * KENYA_VAT_RATE);
}

// Calculate total including VAT
export function calculateTotalWithVAT(amount: number): number {
  return amount + calculateVAT(amount);
}


//  Get name intials
export function getInitials(name: string) {
  const parts = name.split(" ") // ["Mary" , "Jane"]
  const intials = parts[0].charAt(0).toUpperCase() + parts[1].charAt(0).toUpperCase()
  return intials
}