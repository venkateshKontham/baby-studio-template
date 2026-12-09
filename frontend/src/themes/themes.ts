/**
 * Centralized theme registry.
 *
 * A theme is metadata + a set of CSS custom properties (see `src/themes/themes.css`).
 * Components never branch on the theme id; they consume semantic tokens
 * (`bg-primary`, `font-display`, `rounded-[var(--radius)]` ...), so adding or
 * changing a theme never requires duplicating pages or components.
 */
export const THEME_IDS = ["luxury-pastel", "cute-colorful", "elegant-beige", "modern-premium"] as const;

export type ThemeId = (typeof THEME_IDS)[number];

export interface ThemeDefinition {
  id: ThemeId;
  label: string;
  description: string;
  /** Colour scheme hint for native UI (scrollbars, form controls). */
  colorScheme: "light" | "dark";
  /** Swatches for the theme picker preview. */
  swatches: readonly [string, string, string];
}

export const DEFAULT_THEME: ThemeId = "luxury-pastel";

/** localStorage key used to persist the visitor's theme preference. */
export const THEME_STORAGE_KEY = "baby-studio-theme";

export const THEMES: Record<ThemeId, ThemeDefinition> = {
  "luxury-pastel": {
    id: "luxury-pastel",
    label: "Luxury Pastel",
    description: "Blush pink, ivory and soft rose with elegant serif typography.",
    colorScheme: "light",
    swatches: ["#f6d6dc", "#fffaf3", "#c98a98"],
  },
  "cute-colorful": {
    id: "cute-colorful",
    label: "Cute & Colorful",
    description: "Pastel blue, sunny yellow and peach with playful rounded shapes.",
    colorScheme: "light",
    swatches: ["#bfe3f7", "#fff1a8", "#ffc9a8"],
  },
  "elegant-beige": {
    id: "elegant-beige",
    label: "Elegant Beige",
    description: "Warm beige, cream and brown for natural, minimalist layouts.",
    colorScheme: "light",
    swatches: ["#e8dccb", "#faf5ec", "#7a5c43"],
  },
  "modern-premium": {
    id: "modern-premium",
    label: "Modern Premium",
    description: "Dark charcoal, neutral white and muted rose for a cinematic feel.",
    colorScheme: "dark",
    swatches: ["#1d1c1e", "#f4f2ef", "#b88c92"],
  },
};

export function isThemeId(value: unknown): value is ThemeId {
  return typeof value === "string" && (THEME_IDS as readonly string[]).includes(value);
}
