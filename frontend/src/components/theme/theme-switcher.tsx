"use client";

import { THEME_IDS, THEMES, type ThemeId } from "@/themes/themes";
import { useTheme } from "@/themes/use-theme";

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <label className="inline-flex items-center gap-2 text-sm">
      <span className="text-muted-foreground">Theme</span>
      <select
        aria-label="Select website theme"
        data-testid="theme-switcher"
        value={theme}
        onChange={(event) => setTheme(event.target.value as ThemeId)}
        className="h-9 rounded-[var(--radius)] border border-border bg-background px-3 text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        {THEME_IDS.map((id) => (
          <option key={id} value={id}>
            {THEMES[id].label}
          </option>
        ))}
      </select>
    </label>
  );
}
