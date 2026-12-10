"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from "react";

import {
  DEFAULT_THEME,
  isThemeId,
  THEME_LIST,
  THEME_STORAGE_KEY,
  type ThemeDefinition,
  type ThemeId,
} from "./themes";

/*
 * Source of truth: the `data-theme` attribute on <html>. The inline script in
 * the root layout sets it from localStorage before first paint (no flash), so
 * the server can prerender every page with the default theme and React reads
 * the real value after hydration via useSyncExternalStore (no hydration error).
 */

interface ThemeContextValue {
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
  themes: ThemeDefinition[];
  defaultTheme: ThemeId;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function readTheme(): ThemeId {
  const value = document.documentElement.getAttribute("data-theme");
  return isThemeId(value) ? value : DEFAULT_THEME;
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  // Keep other open tabs in sync.
  const onStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY && isThemeId(event.newValue)) {
      document.documentElement.setAttribute("data-theme", event.newValue);
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    observer.disconnect();
    window.removeEventListener("storage", onStorage);
  };
}

function applyTheme(next: ThemeId) {
  const root = document.documentElement;
  root.setAttribute("data-theme", next);
  root.style.colorScheme = next === "modern-premium" ? "dark" : "light";
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // Storage can be unavailable (private mode); the theme still applies for this visit.
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, readTheme, () => DEFAULT_THEME);

  const setTheme = useCallback((next: ThemeId) => {
    if (isThemeId(next)) applyTheme(next);
  }, []);

  const value = useMemo(
    () => ({ theme, setTheme, themes: THEME_LIST, defaultTheme: DEFAULT_THEME }),
    [theme, setTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within <ThemeProvider>");
  return context;
}
