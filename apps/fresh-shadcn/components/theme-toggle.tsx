"use client"

import * as React from "react"
import { MoonIcon, SunIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import { cn } from "@/lib/utils"

export function ThemeToggle({ className }: { className?: string }) {
  const [isDark, setIsDark] = React.useState(false)

  React.useEffect(() => {
    // Check initial theme
    const html = document.documentElement
    const isDarkMode = html.classList.contains("dark")
    setIsDark(isDarkMode)

    // Check localStorage
    const stored = localStorage.getItem("theme")
    if (stored === "dark") {
      html.classList.add("dark")
      setIsDark(true)
    } else if (stored === "light") {
      html.classList.remove("dark")
      setIsDark(false)
    } else {
      // System preference
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
      if (prefersDark) {
        html.classList.add("dark")
        setIsDark(true)
      } else {
        html.classList.remove("dark")
        setIsDark(false)
      }
    }
  }, [])

  const toggleTheme = React.useCallback(() => {
    const html = document.documentElement
    const newIsDark = !isDark

    if (newIsDark) {
      html.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      html.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }

    setIsDark(newIsDark)
  }, [isDark])

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        "fixed top-4 right-[180px] z-50 flex items-center justify-center rounded-lg border border-border bg-background p-2 text-sm font-medium shadow-lg transition-colors hover:bg-accent hover:text-accent-foreground",
        className
      )}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? (
        <HugeiconsIcon icon={SunIcon} className="size-5" />
      ) : (
        <HugeiconsIcon icon={MoonIcon} className="size-5" />
      )}
    </button>
  )
}

