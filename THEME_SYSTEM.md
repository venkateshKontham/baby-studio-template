# Theme system

Four themes share every page and component. A theme is a set of CSS variables; switching it changes
colours, fonts, corner radius, shadows and image treatment, never layout or functionality.

| Id               | Name             | Character | Display / body fonts |
| ---------------- | ---------------- | --------- | -------------------- |
| `luxury-pastel`  | Luxury Pastel    | Blush pink, ivory, cream, muted rose; elegant serif | Cormorant Garamond / Inter |
| `cute-colorful`  | Cute & Colorful  | Pastel blue, peach, soft yellow, lavender; rounded and playful, with decorative clouds and confetti | Fredoka / Nunito |
| `elegant-beige`  | Elegant Beige    | Warm beige, cream, brown; minimalist, squarer corners | Jost / Inter |
| `modern-premium` | Modern Premium   | Dark charcoal, white, muted rose; cinematic, dark colour scheme | Playfair Display / Inter |

## Files

| File | Role |
| ---- | ---- |
| `src/themes/themes.ts` | Registry: `THEME_IDS`, labels, descriptions, swatches, `colorScheme`, `DEFAULT_THEME`, storage key |
| `src/themes/themes.css` | Token values per `[data-theme="..."]` |
| `src/app/globals.css` | Maps tokens to Tailwind utilities (`@theme inline`) and defines shared component classes |
| `src/themes/theme-script.ts` | Inline `<head>` script that applies the saved theme before first paint |
| `src/themes/theme-provider.tsx` | `ThemeProvider` and `useTheme()` |
| `src/components/theme/theme-selector.tsx` | Header / mobile menu selector with active-theme indicator |
| `src/app/layout.tsx` | Loads the fonts (as CSS variables) and renders the init script |

## How it works

1. `<html data-theme="...">` is the single source of truth. The server renders the default theme.
2. Before the page paints, the inline script reads `localStorage["baby-studio-theme"]`, checks it against
   the whitelist of ids, and sets `data-theme` and `color-scheme`. There is no flash of the wrong theme,
   and every page stays statically prerendered.
3. `useTheme()` reads the attribute with `useSyncExternalStore` (and listens for changes from other tabs),
   so React state never disagrees with the DOM and there is no hydration mismatch.
4. `setTheme(id)` updates the attribute, `color-scheme` and `localStorage`. Because the root layout never
   re-renders `<html>`, the choice survives client-side navigation.

```tsx
"use client";
import { useTheme } from "@/themes/theme-provider";

const { theme, setTheme, themes, defaultTheme } = useTheme();
```

## Change the default theme

Set `NEXT_PUBLIC_DEFAULT_THEME` to one of the ids above (in `frontend/.env.local`, on Vercel, or in the
root `.env` for Docker) and rebuild. An unknown value falls back to `luxury-pastel`. Visitors who already
picked a theme keep their choice.

## Tokens

Every theme block in `themes.css` defines the same variables:

| Group | Variables |
| ----- | --------- |
| Colour | `--background`, `--foreground`, `--card`, `--card-foreground`, `--surface`, `--primary`, `--primary-foreground`, `--secondary`, `--secondary-foreground`, `--muted`, `--muted-foreground`, `--accent`, `--accent-foreground`, `--highlight`, `--highlight-2`, `--border`, `--input`, `--ring`, `--destructive`, `--success` |
| Shape | `--radius`, `--radius-lg`, `--radius-pill`, `--shadow-card` |
| Imagery | `--hero-overlay` (gradient over hero photos), `--image-filter` (subtle colour grade) |
| Type | `--font-display`, `--font-body`, `--heading-weight`, `--heading-tracking`, `--heading-transform`, `--eyebrow-tracking` |
| Decoration | `--decor-display` (`block` only in Cute & Colorful) |

Use them through utilities: `bg-background`, `text-foreground`, `bg-primary text-primary-foreground`,
`bg-surface`, `border-border`, `rounded-theme`, `rounded-theme-lg`, `rounded-pill`, `shadow-card`,
`font-display`. Do not use raw palette classes such as `bg-pink-200` in components.

## Add a theme

1. **Register it** in `src/themes/themes.ts`: add the id to `THEME_IDS` and an entry to `THEMES`
   (`label`, `description`, `colorScheme: "light" | "dark"`, three `swatches`, `typography` label).
2. **Define tokens** in `src/themes/themes.css`: copy an existing `[data-theme="..."]` block, rename it to
   the new id and change the values. Every variable listed above must be present.
3. **Fonts (if new):** add the font in `src/app/layout.tsx` with `next/font/google`, a `variable` such as
   `--font-newface` and `preload: false`, add it to `fontVariables`, then reference it in the theme's
   `--font-display` / `--font-body`.
4. **Check contrast:** body text and buttons need WCAG AA (4.5:1 for normal text). The axe tests cover the
   four built-in themes; add the new id to `THEMES` in `tests/e2e/a11y.spec.ts` and `tests/e2e/theme.spec.ts`.
5. Run `npm run test:unit` (checks every registered id has a CSS block) and `npm run test:e2e`.

The init script, provider and selector pick up the new theme automatically.

## Planned

The admin dashboard's theme configuration will set the site-wide default through the API. Visitor
preference will still take priority.
