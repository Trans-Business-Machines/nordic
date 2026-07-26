import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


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