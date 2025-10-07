"use client"

import { useTheme } from "next-themes"
import { Moon, Sun, Laptop } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import * as React from "react"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])

  const icon = !mounted ? (
    <Laptop className="h-4 w-4" aria-hidden />
  ) : theme === "dark" ? (
    <Sun className="h-4 w-4" aria-hidden />
  ) : theme === "light" ? (
    <Moon className="h-4 w-4" aria-hidden />
  ) : (
    <Laptop className="h-4 w-4" aria-hidden />
  )

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button type="button" variant="ghost" aria-label="Theme" className="transition-transform hover:scale-105">
          {icon}
          <span className="sr-only">Open theme options</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-40">
        <DropdownMenuItem onClick={() => mounted && setTheme("light")} aria-label="Switch to light mode">
          <Sun className="mr-2 h-4 w-4" /> Light
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => mounted && setTheme("dark")} aria-label="Switch to dark mode">
          <Moon className="mr-2 h-4 w-4" /> Dark
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => mounted && setTheme("system")} aria-label="Use system theme">
          <Laptop className="mr-2 h-4 w-4" /> System
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default ThemeToggle
