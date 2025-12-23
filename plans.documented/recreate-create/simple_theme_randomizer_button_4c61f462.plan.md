---
name: Simple Theme Randomizer Button
overview: Add a simple "Try Random" button to the fresh-shadcn boilerplate that randomizes all theme properties (Component Library/Base, Style, Theme, Icon Library, Font, Radius, Menu Color, Menu Accent) and applies them in-place via CSS variables. No customizer panel or iframe needed.
todos:
  - id: install-deps
    content: "Install dependencies: nuqs, @hugeicons/react, @hugeicons/core-free-icons, @tabler/icons-react, @phosphor-icons/react, zod, NuqsAdapter"
    status: pending
  - id: copy-registry
    content: Copy registry config files (config.ts, base-colors.ts, themes.ts, bases.ts, fonts.ts) to apps/fresh-shadcn/registry/
    status: pending
  - id: copy-style-css
    content: Copy all 5 style CSS files (style-vega.css, style-nova.css, style-lyra.css, style-maia.css, style-mira.css) to apps/fresh-shadcn/registry/styles/
    status: pending
  - id: copy-styles
    content: Copy styles.tsx to styles.ts and remove React/JSX, keep only data array
    status: pending
  - id: copy-lib
    content: Copy lib files (search-params.ts, fonts.ts, randomize-biases.ts) to apps/fresh-shadcn/lib/
    status: pending
  - id: update-globals-css
    content: Update app/globals.css to import all style CSS files and add custom variants
    status: pending
  - id: create-provider
    content: Create DesignSystemProvider component (copy from v4, remove iframe code)
    status: pending
  - id: create-button
    content: Create ThemeRandomizerButton component with randomizer logic (including base/component library) and R key listener
    status: pending
  - id: update-layout
    content: Update app/layout.tsx to wrap with NuqsAdapter and DesignSystemProvider, load fonts
    status: pending
  - id: update-page
    content: Update app/page.tsx to add ThemeRandomizerButton
    status: pending
  - id: fix-imports
    content: Fix all import paths in copied files to match new structure
    status: pending
  - id: test
    content: Test randomizer button, R key, and all theme properties apply correctly
    status: pending
---

# Simple Theme Randomizer Implementation

Add a minimal theme randomizer button to the existing boilerplate page that applies theme changes in-place.

## Architecture

The system works by:

1. **URL State Management**: Using `nuqs` to sync theme params to URL query strings
2. **CSS Variable Injection**: `DesignSystemProvider` dynamically generates and injects CSS variables based on URL params
3. **Randomizer Logic**: Button randomly selects compatible theme combinations with bias filters
4. **Component Reactivity**: All components use Tailwind classes that reference CSS variables, so they update automatically

## Files to Copy from v4

### 1. Registry Config Files

Copy to `apps/fresh-shadcn/registry/`:

- `config.ts` - Main config with BASE_COLORS, THEMES, STYLES, RADII, MENU_ACCENTS, MENU_COLORS, DEFAULT_CONFIG, buildRegistryTheme()
- `base-colors.ts` - Base color definitions
- `themes.ts` - Theme definitions (full file with all theme CSS vars)
- `bases.ts` - Base definitions (radix/base) - controls Component Library selection
- `styles.tsx` - Style definitions (rename to `styles.ts` and remove React/JSX, keep only data)
- `fonts.ts` - Font registry

### 1b. Style CSS Files

Copy to `apps/fresh-shadcn/registry/styles/`:

- `style-vega.css` - Vega style CSS
- `style-nova.css` - Nova style CSS  
- `style-lyra.css` - Lyra style CSS
- `style-maia.css` - Maia style CSS
- `style-mira.css` - Mira style CSS

### 2. Lib Files

Copy to `apps/fresh-shadcn/lib/`:

- `search-params.ts` - URL param management with nuqs (from `apps/v4/app/(create)/lib/`)
- `fonts.ts` - Font definitions (from `apps/v4/app/(create)/lib/`)
- `randomize-biases.ts` - Randomizer bias logic (from `apps/v4/app/(create)/lib/`)

### 3. Components

Create `apps/fresh-shadcn/components/`:

- `design-system-provider.tsx` - Copy from `apps/v4/app/(create)/components/design-system-provider.tsx` and **remove iframe code** (remove `useIframeMessageListener` call)
- `theme-randomizer-button.tsx` - New simplified component with just the randomizer button and R key listener (extract logic from `customizer-controls.tsx`)

## Files to Modify

### 1. `apps/fresh-shadcn/package.json`

Add dependencies:

```json
{
  "dependencies": {
    "nuqs": "^2.7.2",
    "@hugeicons/core-free-icons": "^1.2.1",
    "@hugeicons/react": "^1.1.1",
    "@tabler/icons-react": "^3.31.0",
    "@phosphor-icons/react": "^2.1.10",
    "zod": "^3.25.76"
  }
}
```

Note: `lucide-react` is already present in fresh-shadcn. Icon libraries supported:

- Lucide (already installed)
- Tabler Icons (add @tabler/icons-react)
- Hugeicons (add @hugeicons/react, @hugeicons/core-free-icons)
- Phosphor Icons (add @phosphor-icons/react)

### 2. `apps/fresh-shadcn/app/layout.tsx`

Wrap children with `NuqsAdapter` and `DesignSystemProvider`, and load fonts:

```tsx
import { NuqsAdapter } from "nuqs/adapters/next/app"
import { DesignSystemProvider } from "@/components/design-system-provider"
import { FONTS } from "@/lib/fonts"

// Generate font variables from all fonts
const fontVariables = FONTS.map(f => f.font.variable).join(" ")

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <NuqsAdapter>
          <DesignSystemProvider>
            {children}
          </DesignSystemProvider>
        </NuqsAdapter>
      </body>
    </html>
  )
}
```

Note: Fonts are loaded via `next/font/google` in `lib/fonts.ts` and applied via CSS variables. The `fontVariables` className ensures all font CSS variables are available.

### 3. `apps/fresh-shadcn/app/globals.css`

Add style CSS imports and custom variants (after existing imports):

```css
@import "../registry/styles/style-vega.css" layer(base);
@import "../registry/styles/style-nova.css" layer(base);
@import "../registry/styles/style-lyra.css" layer(base);
@import "../registry/styles/style-maia.css" layer(base);
@import "../registry/styles/style-mira.css" layer(base);

@custom-variant style-vega (&:where(.style-vega *));
@custom-variant style-nova (&:where(.style-nova *));
@custom-variant style-lyra (&:where(.style-lyra *));
@custom-variant style-maia (&:where(.style-maia *));
@custom-variant style-mira (&:where(.style-mira *));
```

### 4. `apps/fresh-shadcn/app/page.tsx`

Add the randomizer button (floating or top-right):

```tsx
import { ThemeRandomizerButton } from "@/components/theme-randomizer-button"

export default function Home() {
  return (
    <div className="...">
      <ThemeRandomizerButton />
      {/* existing content */}
    </div>
  )
}
```

## Modifications Needed

### DesignSystemProvider Simplification

- Remove `useIframeMessageListener` import and call (line 10, 26)
- Keep all CSS variable injection logic
- Keep font, style, and base color class management

### ThemeRandomizerButton Component

Create a new simplified component that:

- Extracts `handleRandomize` logic from `customizer-controls.tsx` (lines 56-109)
- **Includes `base` parameter** (Component Library: Radix/Base) in randomization
- Randomizes all properties:
  - `base`: Radix UI or Base UI (from BASES)
  - `style`: Vega | Nova | Maia | Lyra | Mira
  - `baseColor`: Neutral | Stone | Zinc | Gray
  - `theme`: All available themes (Amber, Blue, Cyan, etc.)
  - `iconLibrary`: Lucide | Tabler Icons | Hugeicons | Phosphor Icons
  - `font`: Inter | Noto Sans | Nunito Sans | Figtree | etc.
  - `radius`: None | Small | Medium | Large | Default
  - `menuColor`: Default | Inverted
  - `menuAccent`: Subtle | Bold
- Adds R key listener (lines 111-130)
- Renders a simple button with dice icon
- Uses `useDesignSystemSearchParams` hook for state management
- No locks functionality needed (simplified)

### Registry Config Adjustments

- `styles.tsx` → `styles.ts`: Remove React imports and JSX, keep only the data array
- Ensure all imports in `config.ts` point to correct paths
- May need to adjust font value mapping if registry fonts structure differs

### Import Path Updates

All copied files use `@/registry/...` and `@/app/(create)/...` imports. Update to:

- `@/registry/...` → should work if registry folder is at root
- `@/app/(create)/lib/...` → `@/lib/...` (since we're copying to `lib/`)

## Implementation Steps

1. **Install dependencies**: Add `nuqs`, `@hugeicons/react`, `@hugeicons/core-free-icons`, `@tabler/icons-react`, `@phosphor-icons/react`, `zod` to package.json
2. **Copy registry files**: Copy `config.ts`, `base-colors.ts`, `themes.ts`, `bases.ts`, `fonts.ts` to `apps/fresh-shadcn/registry/`
3. **Copy style CSS files**: Copy all 5 style CSS files to `apps/fresh-shadcn/registry/styles/`
4. **Copy and modify styles**: Copy `styles.tsx` to `styles.ts`, remove React/JSX
5. **Copy lib files**: Copy `search-params.ts`, `fonts.ts`, `randomize-biases.ts` to `apps/fresh-shadcn/lib/`
6. **Update globals.css**: Add style CSS imports and custom variants
7. **Create DesignSystemProvider**: Copy and simplify (remove iframe code)
8. **Create ThemeRandomizerButton**: New component with randomizer logic (including base/component library)
9. **Update layout.tsx**: Wrap with NuqsAdapter and DesignSystemProvider, load fonts
10. **Update page.tsx**: Add ThemeRandomizerButton
11. **Fix imports**: Update all import paths to match new structure
12. **Test**: Verify button works, R key works, all theme properties apply correctly

## Randomization Properties

The randomizer will set all these properties via URL params and DesignSystemProvider:

1. **Component Library (Base)**: Radix UI | Base UI
2. **Style**: Vega | Nova | Maia | Lyra | Mira (applied via body class + CSS)
3. **Base Color**: Neutral | Stone | Zinc | Gray
4. **Theme**: Amber | Blue | Cyan | Emerald | Fuchsia | Green | Indigo | Lime | Orange | Pink | Purple | Red | Rose | Sky | Teal | Violet | Yellow | Neutral | Stone | Zinc | Gray
5. **Icon Library**: Lucide | Tabler Icons | Hugeicons | Phosphor Icons
6. **Font**: Inter | Noto Sans | Nunito Sans | Figtree | Roboto | Raleway | DM Sans | Public Sans | Outfit | JetBrains Mono
7. **Radius**: None | Small | Medium | Large | Default
8. **Menu Color**: Default | Inverted
9. **Menu Accent**: Subtle | Bold

## Key Simplifications

- No customizer panel/sidebar
- No iframe or preview functionality
- No lock buttons
- No picker components
- Just a single button that randomizes and applies themes in-place
- All changes apply immediately via CSS variables and body classes