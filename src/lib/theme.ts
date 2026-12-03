// Theme: light by default. A visitor can switch to dark; the choice lives on <html data-theme> and in localStorage.
export type Theme = "system" | "light" | "dark";
export const THEME_KEY = "theme";
const EVENT = "themechange";

export const storedTheme = (): Theme => {
  try { const t = localStorage.getItem(THEME_KEY); return t === "light" || t === "dark" ? t : "system"; } catch { return "system"; }
};

/** Whether the page is showing dark colours right now. */
export const isDark = () => {
  return document.documentElement.dataset.theme === "dark";
};

export function setTheme(t: Theme) {
  const html = document.documentElement;
  if (t === "system") delete html.dataset.theme; else html.dataset.theme = t;
  try { if (t === "system") localStorage.removeItem(THEME_KEY); else localStorage.setItem(THEME_KEY, t); } catch { /* storage unavailable: still applies for this visit */ }
  dispatchEvent(new Event(EVENT));
}

/** Calls back when the visitor switches the theme. */
export function onThemeChange(cb: () => void) {
  addEventListener(EVENT, cb);
  return () => removeEventListener(EVENT, cb);
}

/** Runs in <head> before the first paint, so a saved theme never flashes. */
export const THEME_SCRIPT = `(function(){document.documentElement.classList.add("js");try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
