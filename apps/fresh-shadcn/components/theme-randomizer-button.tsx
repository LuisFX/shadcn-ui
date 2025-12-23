"use client"

import * as React from "react"
import { DiceFaces05Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import { cn } from "@/lib/utils"
import {
  BASE_COLORS,
  BASES,
  getThemesForBaseColor,
  iconLibraries,
  MENU_ACCENTS,
  MENU_COLORS,
  RADII,
  STYLES,
} from "@/registry/config"
import { FONTS } from "@/lib/fonts"
import {
  applyBias,
  RANDOMIZE_BIASES,
  type RandomizeContext,
} from "@/lib/randomize-biases"
import { useDesignSystemSearchParams } from "@/lib/search-params"

function randomItem<T>(array: readonly T[]): T {
  return array[Math.floor(Math.random() * array.length)]
}

export function ThemeRandomizerButton({ className }: { className?: string }) {
  const [params, setParams] = useDesignSystemSearchParams()

  const handleRandomize = React.useCallback(() => {
    // Randomize base (Component Library)
    const selectedBase = randomItem(BASES).name

    // Randomize baseColor
    const baseColor = randomItem(BASE_COLORS).name

    // Randomize style
    const selectedStyle = randomItem(STYLES).name

    // Build context for bias application.
    const context: RandomizeContext = {
      style: selectedStyle,
      baseColor,
    }

    const availableThemes = getThemesForBaseColor(baseColor)
    const availableFonts = applyBias(FONTS, context, RANDOMIZE_BIASES.fonts)
    const availableRadii = applyBias(RADII, context, RANDOMIZE_BIASES.radius)

    const selectedTheme = randomItem(availableThemes).name
    const selectedFont = randomItem(availableFonts).value
    const selectedRadius = randomItem(availableRadii).name
    const selectedIconLibrary = randomItem(Object.values(iconLibraries)).name
    const selectedMenuAccent = randomItem(MENU_ACCENTS).value
    const selectedMenuColor = randomItem(MENU_COLORS).value

    setParams({
      base: selectedBase,
      style: selectedStyle,
      baseColor,
      theme: selectedTheme,
      iconLibrary: selectedIconLibrary,
      font: selectedFont,
      menuAccent: selectedMenuAccent,
      menuColor: selectedMenuColor,
      radius: selectedRadius,
    })
  }, [setParams])

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "r" || e.key === "R") && !e.metaKey && !e.ctrlKey) {
        if (
          (e.target instanceof HTMLElement && e.target.isContentEditable) ||
          e.target instanceof HTMLInputElement ||
          e.target instanceof HTMLTextAreaElement ||
          e.target instanceof HTMLSelectElement
        ) {
          return
        }

        e.preventDefault()
        handleRandomize()
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [handleRandomize])

  return (
    <button
      onClick={handleRandomize}
      className={cn(
        "fixed top-4 right-4 z-50 flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium shadow-lg transition-colors hover:bg-accent hover:text-accent-foreground",
        className
      )}
      title="Press R to randomize"
    >
      <HugeiconsIcon icon={DiceFaces05Icon} className="size-4" />
      <span>Try Random</span>
      <kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:inline-flex">
        R
      </kbd>
    </button>
  )
}

