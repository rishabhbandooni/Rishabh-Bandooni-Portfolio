"use client";
import { useSyncExternalStore } from "react";
import { onThemeChange, setTheme, storedTheme, type Theme } from "@/lib/theme";

const NEXT: Record<Theme, Theme> = { system: "light", light: "dark", dark: "system" };
const LABEL: Record<Theme, string> = { system: "System", light: "Light", dark: "Dark" };

/** One button that cycles System → Light → Dark. System follows the device and is the default. */
export function ThemeToggle() {
  const theme = useSyncExternalStore(onThemeChange, storedTheme, () => "system" as Theme);
  return (
    <button type="button" className="theme" onClick={() => setTheme(NEXT[theme])}
      aria-label={`Colour theme: ${LABEL[theme]}. Switch to ${LABEL[NEXT[theme]]}.`}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {theme === "system" && <><rect x="3" y="4.5" width="18" height="12" rx="2.5" /><path d="M9 20h6M12 16.5V20" /></>}
        {theme === "light" && <><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" /></>}
        {theme === "dark" && <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />}
      </svg>
      <span className="tip" aria-hidden="true">{LABEL[theme]}</span>
    </button>
  );
}
