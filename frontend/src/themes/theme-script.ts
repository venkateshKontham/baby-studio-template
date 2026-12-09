import { DEFAULT_THEME, THEME_IDS, THEME_STORAGE_KEY } from "./themes";

/**
 * Inline script executed in <head> before first paint. It applies the persisted
 * theme to <html data-theme> so there is no flash of the default theme, while the
 * root layout itself stays statically prerenderable (no cookies() read).
 * Only whitelisted ids are applied.
 */
export const themeInitScript = `(function(){try{var a=${JSON.stringify(THEME_IDS)};var t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});if(a.indexOf(t)<0)t=${JSON.stringify(DEFAULT_THEME)};document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
