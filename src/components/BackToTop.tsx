"use client";
import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/kit";

/** A small button that appears only near the end of the page and takes you back to the top. */
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      const end = document.documentElement.scrollHeight - innerHeight;
      setShow(scrollY > innerHeight && end - scrollY < innerHeight * 1.2);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(run); };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    onScroll();
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);
  const up = () => {
    scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    document.getElementById("main")?.focus({ preventScroll: true });
  };
  return (
    <button type="button" className={`totop${show ? " on" : ""}`} onClick={up} aria-label="Back to top" tabIndex={show ? undefined : -1} aria-hidden={!show || undefined}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5.5 11.5L12 5l6.5 6.5" /></svg>
    </button>
  );
}
