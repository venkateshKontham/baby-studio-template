import { DEFAULT_THEME, THEME_IDS, THEME_STORAGE_KEY, THEMES } from "./themes";

const DARK_THEMES = THEME_IDS.filter((id) => THEMES[id].colorScheme === "dark");

/**
 * Inline script executed in <head> before first paint. It applies the persisted
 * theme to <html data-theme> (and the native color-scheme), so there is no flash
 * of the default theme while every page stays statically prerendered.
 * Only whitelisted theme ids are ever applied.
 */
export const themeInitScript = `(function(){try{var a=${JSON.stringify(THEME_IDS)},d=${JSON.stringify(DARK_THEMES)};var t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});if(a.indexOf(t)<0)t=${JSON.stringify(DEFAULT_THEME)};var r=document.documentElement;r.setAttribute("data-theme",t);r.style.colorScheme=d.indexOf(t)<0?"light":"dark"}catch(e){}})()`;
