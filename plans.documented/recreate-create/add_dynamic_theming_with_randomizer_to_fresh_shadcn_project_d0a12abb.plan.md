---
name: Add Dynamic Theming with Randomizer to Fresh Shadcn Project
overview: Copy and adapt the create feature's theming system from v4 to the fresh shadcn project, enabling on-the-fly theme randomization via a new /create route. This includes copying components, hooks, lib files, and setting up the registry config dependencies.
todos:
  - id: install-deps
    content: "Install required dependencies: nuqs, @hugeicons/core-free-icons, @hugeicons/react"
    status: pending
  - id: copy-registry
    content: Copy registry config files (config.ts, base-colors.ts, themes.ts, bases.ts, styles.ts, radii.ts) to apps/fresh-shadcn/registry/
    status: pending
  - id: copy-components
    content: Copy all component files from apps/v4/app/(create)/components/ to apps/fresh-shadcn/app/(create)/components/
    status: pending
    dependencies:
      - copy-registry
  - id: copy-hooks
    content: Copy hooks (use-locks.tsx, use-iframe-sync.tsx) to apps/fresh-shadcn/app/(create)/hooks/
    status: pending
  - id: copy-lib
    content: Copy lib files (search-params.ts, fonts.ts, randomize-biases.ts, constants.ts, utils.ts) to apps/fresh-shadcn/app/(create)/lib/
    status: pending
    dependencies:
      - copy-registry
  - id: create-route-structure
    content: Create apps/fresh-shadcn/app/(create)/create/ directory with page.tsx and layout.tsx
    status: pending
    dependencies:
      - copy-components
      - copy-hooks
      - copy-lib
  - id: integrate-providers
    content: Add DesignSystemProvider and LocksProvider to create route layout
    status: pending
    dependencies:
      - create-route-structure
  - id: update-imports
    content: Fix any broken imports in copied files (verify path aliases work)
    status: pending
    dependencies:
      - copy-components
      - copy-hooks
      - copy-lib
  - id: simplify-iframe
    content: Simplify or remove iframe-related code if not using preview iframe
    status: pending
    dependencies:
      - copy-components
      - copy-hooks
  - id: test-randomizer
    content: "Test randomizer functionality: R key and Try Random button"
    status: pending
    dependencies:
      - integrate-providers
      - update-imports
---

# Add Dynamic Theming with Randomizer to Fresh Shadcn Project

## Overview

Transform the fresh shadcn project into a dynamically themable app by copying the create feature's theming system from v4. The theming will be accessible via a new `/create` route with a randomizer that allows pressing `R` or clicking "Try Random" to shuffle theme combinations.

## Architecture

The system works by:

1. **URL State Management**: Using `nuqs` to sync theme params (baseColor, theme, radius, font, etc.) to URL
2. **CSS Variable Injection**: `DesignSystemProvider` dynamically generates and injects CSS variables based on params
3. **Randomizer Logic**: `CustomizerControls` randomly selects compatible theme combinations with bias filters
4. **Component Reactivity**: All components use Tailwind classes that reference CSS variables, so they update automatically

## Files to Copy from v4

### 1. Components (from `apps/v4/app/(create)/components/`)

Copy these components to `apps/fresh-shadcn/app/(create)/components/`:

- `customizer.tsx` - Main customizer sidebar UI
- `customizer-controls.tsx` - Randomizer and reset buttons
- `design-system-provider.tsx` - **CRITICAL**: Injects CSS variables dynamically
- `accent-picker.tsx` - Menu accent picker
- `base-color-picker.tsx` - Base color picker
- `base-picker.tsx` - Base (radix/base) picker
- `font-picker.tsx` - Font picker
- `icon-library-picker.tsx` - Icon library picker
- `menu-picker.tsx` - Menu color picker
- `preset-picker.tsx` - Preset theme picker
- `radius-picker.tsx` - Border radius picker
- `style-picker.tsx` - Style picker
- `theme-picker.tsx` - Theme picker
- `picker.tsx` - Base picker component (used by others)
- `lock-button.tsx` - Lock parameter button
- `preview-style.tsx` - Preview styling (can be simplified)

### 2. Hooks (from `apps/v4/app/(create)/hooks/`)

Copy to `apps/fresh-shadcn/app/(create)/hooks/`:

- `use-locks.tsx` - Lock/unlock theme parameters
- `use-iframe-sync.tsx` - Iframe message sync (can be simplified if no iframe)

### 3. Lib Files (from `apps/v4/app/(create)/lib/`)

Copy to `apps/fresh-shadcn/app/(create)/lib/`:

- `search-params.ts` - **CRITICAL**: URL param management with nuqs
- `fonts.ts` - Font definitions
- `randomize-biases.ts` - **CRITICAL**: Randomizer bias logic
- `constants.ts` - Constants (ALLOWED_ITEM_TYPES, etc.)
- `utils.ts` - Utility functions

### 4. Registry Config (from `apps/v4/registry/`)

**Option A (Recommended)**: Copy minimal registry files to `apps/fresh-shadcn/registry/`:

- `config.ts` - Contains BASE_COLORS, THEMES, STYLES, RADII, MENU_ACCENTS, MENU_COLORS, DEFAULT_CONFIG, buildRegistryTheme()
- `base-colors.ts` - Base color definitions
- `themes.ts` - Theme definitions  
- `bases.ts` - Base definitions (radix/base)
- `styles.ts` - Style definitions
- `radii.ts` - Radius definitions
- `fonts.ts` - Font registry (if exists)

**Option B**: Create simplified versions with just the essentials needed for theming

### 5. Create Route Structure

Create `apps/fresh-shadcn/app/(create)/create/`:

- `page.tsx` - Main create page (simplified version of v4's create page)
- `layout.tsx` - Layout wrapper (if needed)

## Dependencies to Install

Add to `apps/fresh-shadcn/package.json`:

```json
{
  "dependencies": {
    "nuqs": "^2.7.2",
    "@hugeicons/core-free-icons": "^1.2.1",
    "@hugeicons/react": "^1.1.1"
  }
}
```



## Modifications Needed

### 1. Import Path Updates

All copied files use `@/app/(create)/...` and `@/registry/...` imports. These should work as-is if:

- `tsconfig.json` has proper path aliases
- Registry files are copied to `apps/fresh-shadcn/registry/`

### 2. DesignSystemProvider Integration

Wrap the root layout or create route with `DesignSystemProvider`:

```tsx
// apps/fresh-shadcn/app/(create)/create/layout.tsx
import { DesignSystemProvider } from "@/app/(create)/components/design-system-provider"

export default function CreateLayout({ children }) {
  return (
    <DesignSystemProvider>
      {children}
    </DesignSystemProvider>
  )
}
```



### 3. Simplify for Fresh Project

Since this is a fresh project (not v4's full registry):

- Remove iframe/preview dependencies if not needed
- Simplify `use-iframe-sync.tsx` or remove iframe message handling
- Remove item explorer/picker components if not using component registry
- Keep only theming-related pickers

### 4. Create Page Structure

The create page should have:

- `Customizer` component (sidebar with all pickers)
- `CustomizerControls` (randomizer button)
- Main content area where theme is applied
- Optional: Simple preview area showing theme

### 5. LocksProvider Setup

Wrap create route with `LocksProvider`:

```tsx
import { LocksProvider } from "@/app/(create)/hooks/use-locks"

// In layout or page
<LocksProvider>
  <Customizer />
  {/* ... */}
</LocksProvider>
```



## Implementation Steps

1. **Install dependencies**: `nuqs`, `@hugeicons/*`
2. **Copy registry config files**: Copy essential registry files to `apps/fresh-shadcn/registry/`
3. **Copy components**: Copy all component files to `apps/fresh-shadcn/app/(create)/components/`
4. **Copy hooks**: Copy hooks to `apps/fresh-shadcn/app/(create)/hooks/`
5. **Copy lib files**: Copy lib files to `apps/fresh-shadcn/app/(create)/lib/`
6. **Create route structure**: Create `apps/fresh-shadcn/app/(create)/create/` with page and layout
7. **Update imports**: Fix any broken imports (should mostly work with path aliases)
8. **Integrate providers**: Add `DesignSystemProvider` and `LocksProvider` to layout
9. **Test randomizer**: Verify `R` key and "Try Random" button work
10. **Apply to main app**: Optionally wrap root layout with `DesignSystemProvider` to theme entire app

## Key Files to Modify After Copying

- `apps/fresh-shadcn/app/(create)/create/page.tsx` - Create main page structure
- `apps/fresh-shadcn/app/(create)/create/layout.tsx` - Add providers
- `apps/fresh-shadcn/app/layout.tsx` - Optionally add DesignSystemProvider for app-wide theming
- Any component imports that reference v4-specific paths

## Testing Checklist

- [ ] Randomizer button works
- [ ] `R` key triggers randomization
- [ ] Theme changes apply immediately to components