"use client";
import { useEffect } from "react";

/** Fades `.reveal` elements in the first time they come into view, a few at a time. */
export function Reveal() {
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>(".reveal")];
    els.forEach((el, i) => { if (!el.style.transitionDelay) el.style.transitionDelay = `${(i % 4) * 60}ms`; });
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
