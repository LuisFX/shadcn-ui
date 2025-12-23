"use client"

import * as React from "react"
import { useDesignSystemSearchParams } from "@/lib/search-params"
import { iconLibraries } from "@/registry/config"

// Import icon components from different libraries
import { SparklesIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { IconSparkles } from "@tabler/icons-react"
import { Sparkles } from "lucide-react"
import { Sparkle } from "@phosphor-icons/react"

export function DynamicIcon() {
  const [{ iconLibrary }] = useDesignSystemSearchParams()

  const iconProps = {
    className: "size-6",
    strokeWidth: 2,
  }

  switch (iconLibrary) {
    case "lucide":
      return <Sparkles {...iconProps} />
    case "tabler":
      return <IconSparkles {...iconProps} />
    case "hugeicons":
      return <HugeiconsIcon icon={SparklesIcon} {...iconProps} />
    case "phosphor":
      return <Sparkle {...iconProps} weight="regular" />
    default:
      return <Sparkles {...iconProps} />
  }
}

