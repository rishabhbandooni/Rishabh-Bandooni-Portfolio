"use client";
import { useEffect } from "react";
import { prefersReducedMotion } from "@/lib/kit";

/**
 * Each section's content wrapper ([data-enter]) fades up once, as it starts entering the viewport.
 * Only the wrapper moves (opacity + transform), never the section or its background.
 */
export function Reveal() {
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>("[data-enter]")];
    if (prefersReducedMotion()) { els.forEach((el) => el.classList.add("in")); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -4% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
