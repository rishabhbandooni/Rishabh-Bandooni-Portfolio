"use client";
import { useEffect } from "react";
import { mixPalette, paint, palette } from "@/lib/worlds";
import { isDark, onThemeChange } from "@/lib/theme";

const smooth = (t: number) => { const x = Math.min(1, Math.max(0, t)); return x * x * (3 - 2 * x); };

/**
 * The page takes on the colours of the section you're reading. Near each boundary the two
 * sections' colours blend with your scroll position, so the change is continuous, not a switch.
 * With `fixed`, the page simply stays in that world (used by the case study pages).
 */
export function World({ fixed }: { fixed?: string }) {
  useEffect(() => {
    const body = document.body;

    if (fixed) {
      const run = () => { const p = palette("home", isDark()); paint(body, mixPalette(p, p, 0)); };
      run();
      const off = onThemeChange(run);
      return () => { off(); ["--bg", "--ink", "--card", "--acc"].forEach((k) => body.style.removeProperty(k)); };
    }

    const zones = [...document.querySelectorAll<HTMLElement>("main [data-w]")];
    // The page already starts in the first world's colours, so the first frame has nothing to paint
    let tops: number[] = [], raf = 0, last = `${zones[0]?.dataset.w}|${zones[0]?.dataset.w}|0.000|${isDark()}`;
    const measure = () => { tops = zones.map((z) => z.getBoundingClientRect().top + scrollY); };
    const frame = () => {
      raf = 0;
      const dark = isDark(), center = scrollY + innerHeight * 0.5, band = innerHeight * 0.9;
      let k = 0;
      for (let i = 0; i < tops.length; i++) if (tops[i] <= center) k = i;
      // The nearest boundary within half a band decides whether we're mid-blend
      let from = zones[k].dataset.w!, to = from, t = 0;
      for (const j of [k, k + 1]) {
        if (j <= 0 || j >= tops.length) continue;
        const d = center - tops[j];
        if (Math.abs(d) < band / 2) { from = zones[j - 1].dataset.w!; to = zones[j].dataset.w!; t = smooth(d / band + 0.5); break; }
      }
      const key = `${from}|${to}|${t.toFixed(3)}|${dark}`;
      if (key === last) return;
      last = key;
      paint(body, mixPalette(palette(from, dark), palette(to, dark), t));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(frame); };
    const onResize = () => { measure(); onScroll(); };
    const ro = new ResizeObserver(onResize);
    ro.observe(document.querySelector("main")!);
    measure();
    frame();
    addEventListener("scroll", onScroll, { passive: true });
    const off = onThemeChange(onResize);
    return () => { removeEventListener("scroll", onScroll); off(); ro.disconnect(); cancelAnimationFrame(raf); };
  }, [fixed]);
  return null;
}
