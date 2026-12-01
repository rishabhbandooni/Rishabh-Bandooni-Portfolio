"use client";
import { useSyncExternalStore } from "react";
import { isDark, onThemeChange, setTheme } from "@/lib/theme";

/**
 * Light or dark. The first visit follows the device's setting; one tap switches to the other mode,
 * and that choice is remembered from then on.
 */
export function ThemeToggle() {
  const dark = useSyncExternalStore(onThemeChange, isDark, () => false);
  const next = dark ? "light" : "dark";
  return (
    <button type="button" className="theme" onClick={() => setTheme(next)} aria-label={`Switch to ${next} mode`} suppressHydrationWarning>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {dark
          ? <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
          : <><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" /></>}
      </svg>
      <span className="tip" aria-hidden="true">{dark ? "Dark" : "Light"}</span>
    </button>
  );
}
