import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { PricingDuration, NavItem, AttractionCardProps } from "@/lib/types"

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

export const links: NavItem[] = [
  {
    href: "home",
    label: "Home",
  },
  {
    href: "about",
    label: "About",
  },
  {
    href: "rules",
    label: "House rules",
  },
  {
    href: "listings",
    label: "Listings",
  },
  {
    href: "contact",
    label: "Contact",
  },
  {
    href: "local-attractions",
    label: "Local Attractions",
  }
]


export const attractions: AttractionCardProps[] = [
  {
    image: "/images/giraffe_center.png",
    name: "GIRAFFE CENTRE",
    description: "Feed endangered Rothschild giraffes by hand from a unique elevated viewing platform.",
    googleMapsURL: "https://maps.app.goo.gl/sjD73md2JLAWE5fE8"
  },
  {
    image: "/images/karen_blixen.png",
    name: "KAREN BLIXEN MUSEUM",
    description: "Tour the beautifully preserved 20th-century farmhouse featured in the famous memoir Out of Africa.",
    googleMapsURL: "https://maps.app.goo.gl/pWc11Q5SqM6isVAP6"
  },
  {
    image: "/images/Oloolua_nature__trail.png",
    name: "OLOOLUA NATURE TRAIL",
    description: "Hike through a serene indigenous forest featuring hidden caves, a waterfall, and peaceful walking pathways.",
    googleMapsURL: "https://maps.app.goo.gl/eeKGVykq5PmoTtmg7"
  },
  {
    image: "/images/karen_country_club_2.png",
    name: "KAREN COUNTRY CLUB",
    description: "A premier, family-oriented private club founded in 1937, famous for its rich colonial heritage, 18-hole golf course and hospitality amenities.",
    googleMapsURL: "https://maps.app.goo.gl/PEhMBTCjgd5zwwW78"
  },
  {
    image: "/images/the_hub_karen.png",
    name: "THE HUB KAREN",
    description: "A massive mall and entertainment centre that hosts both international and local retailers, has over 85 stores and is known for shopping, dining, and a relaxed atmosphere.",
    googleMapsURL: "https://maps.app.goo.gl/VkuwE9PctSTxKTFb7"
  },
  {
    image: "/images/nairobi_park.png",
    name: "NAIROBI NATIONAL PARK",
    description: "Kenya's oldest national park and the only protected wildlife reserve in the world located right next to a capital city's skyline.",
    googleMapsURL: "https://maps.app.goo.gl/iffwA4HNDTpgduc76"
  }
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
  const intials = name.charAt(0).toUpperCase()
  return intials
}