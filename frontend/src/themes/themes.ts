/**
 * Centralized theme registry.
 *
 * A theme = metadata here + one block of CSS custom properties in themes.css.
 * Components never branch on the theme id; they use semantic tokens
 * (bg-primary, font-display, rounded-[var(--radius)], ...). Adding a theme never
 * requires duplicating a page or component. See THEME_SYSTEM.md.
 */
import { publicEnv } from "@/lib/env";

export const THEME_IDS = ["luxury-pastel", "cute-colorful", "elegant-beige", "modern-premium"] as const;

export type ThemeId = (typeof THEME_IDS)[number];

export interface ThemeDefinition {
  id: ThemeId;
  label: string;
  description: string;
  /** Native UI colour scheme (form controls, scrollbars). */
  colorScheme: "light" | "dark";
  /** Preview swatches for the theme selector: background, primary, accent. */
  swatches: readonly [string, string, string];
  /** Human-readable typography pairing (documentation / selector). */
  typography: string;
}

export const THEMES: Record<ThemeId, ThemeDefinition> = {
  "luxury-pastel": {
    id: "luxury-pastel",
    label: "Luxury Pastel",
    description: "Blush pink, ivory, cream and muted rose with elegant serif headings.",
    colorScheme: "light",
    swatches: ["#fbf6f1", "#a4677a", "#f2d5da"],
    typography: "Cormorant Garamond + Inter",
  },
  "cute-colorful": {
    id: "cute-colorful",
    label: "Cute & Colorful",
    description: "Pastel blue, peach, soft yellow and lavender with playful rounded shapes.",
    colorScheme: "light",
    swatches: ["#f1f8fd", "#2f6fa8", "#ffd9c2"],
    typography: "Fredoka + Nunito",
  },
  "elegant-beige": {
    id: "elegant-beige",
    label: "Elegant Beige",
    description: "Warm beige, cream and brown for natural, minimalist presentation.",
    colorScheme: "light",
    swatches: ["#f7f1e7", "#6e5039", "#e4d6c2"],
    typography: "Jost + Inter",
  },
  "modern-premium": {
    id: "modern-premium",
    label: "Modern Premium",
    description: "Dark charcoal, white and muted rose for cinematic, minimalist layouts.",
    colorScheme: "dark",
    swatches: ["#1f1d20", "#c9a0a7", "#f4f2ef"],
    typography: "Playfair Display + Inter",
  },
};

export const THEME_LIST: ThemeDefinition[] = THEME_IDS.map((id) => THEMES[id]);

/** localStorage key used to persist the visitor's theme preference. */
export const THEME_STORAGE_KEY = "baby-studio-theme";

export function isThemeId(value: unknown): value is ThemeId {
  return typeof value === "string" && (THEME_IDS as readonly string[]).includes(value);
}

/** Site-wide default, configurable with NEXT_PUBLIC_DEFAULT_THEME (falls back to Luxury Pastel). */
export const DEFAULT_THEME: ThemeId = isThemeId(publicEnv.defaultTheme)
  ? publicEnv.defaultTheme
  : "luxury-pastel";
