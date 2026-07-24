"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"

export function ThemeToggler() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <Button
      type="button"
      variant="outline"
      aria-label="Toggle theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="flex cursor-pointer items-center justify-center bg-transparent hover:bg-transparent focus:bg-transparent"
    >
      <Moon className="size-5 text-navy-azul dark:hidden" />
      <Sun className="hidden size-5 text-white dark:block" />
    </Button>
  )
}
