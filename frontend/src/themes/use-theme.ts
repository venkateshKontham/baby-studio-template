"use client";

import { useCallback, useSyncExternalStore } from "react";

import { DEFAULT_THEME, isThemeId, THEME_STORAGE_KEY, type ThemeId } from "./themes";

/*
 * The <html data-theme> attribute is the single source of truth. It is set before
 * paint by the inline init script and survives client-side navigation because the
 * root layout never re-renders <html>. This hook subscribes to that attribute.
 */

function readTheme(): ThemeId {
  const value = document.documentElement.getAttribute("data-theme");
  return isThemeId(value) ? value : DEFAULT_THEME;
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => DEFAULT_THEME);

  const setTheme = useCallback((next: ThemeId) => {
    if (!isThemeId(next)) return;
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage may be unavailable (private mode, blocked); theme still applies for this visit.
    }
  }, []);

  return { theme, setTheme };
}
