"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

type State = "top" | "hidden" | "mono";
const MOBILE = "(max-width: 860px)";
const TOP = 64; // within this many px of the top, the full name shows
const THRESHOLD = 8; // ignore scroll jitter smaller than this
const MENU = [["work", "Work"], ["experience", "Experience"], ["skills", "Skills"], ["contact", "Contact"]];

/**
 * Desktop: plain name top left and theme switch top right, both scroll away with the page.
 * Mobile: the full name sits top left and the switch top right (the switch scrolls away with the page). On phones the switch is in the menu.
 * Scrolling down fades the name out; scrolling up brings back a compact "RB"; the top restores the full name.
 * Below 1200px, where the reading rail is hidden, a menu button opens a full-screen list of sections.
 */
export function Header({ name }: { name: string }) {
  const [state, setState] = useState<State>("top");
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  useEffect(() => {
    const mq = matchMedia(MOBILE);
    let last = scrollY, raf = 0;
    const run = () => {
      raf = 0;
      const y = scrollY;
      if (!mq.matches || y <= TOP) { setState("top"); last = y; return; }
      const d = y - last;
      if (Math.abs(d) < THRESHOLD) return;
      setState(d > 0 ? "hidden" : "mono");
      last = y;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(run); };
    // A reload part-way down the page starts with the monogram, so there's always a way home
    raf = requestAnimationFrame(() => { raf = 0; if (mq.matches && scrollY > TOP) setState("mono"); });
    addEventListener("scroll", onScroll, { passive: true });
    mq.addEventListener("change", run);
    return () => { removeEventListener("scroll", onScroll); mq.removeEventListener("change", run); cancelAnimationFrame(raf); };
  }, []);

  const fullHidden = state !== "top";
  return (
    <div className="corner" data-state={state}>
      <Link className="name" href="/#top" aria-hidden={fullHidden || undefined} tabIndex={fullHidden ? -1 : undefined}>{name}</Link>
      <Link className="monogram" href="/#top" aria-label={`${name}, back to top`} aria-hidden={state !== "mono" || undefined} tabIndex={state === "mono" ? undefined : -1}>RB</Link>
      <ThemeToggle />
      <button type="button" className="burger" aria-label="Open menu" aria-haspopup="dialog" onClick={() => menu.current?.showModal()} />
      <dialog className="menu" ref={menu} aria-label="Menu">
        <b>{name}</b>
        <ThemeToggle />
        <button type="button" className="burger x" aria-label="Close menu" onClick={close} />
        <nav aria-label="Sections">
          {MENU.map(([id, label]) => <Link key={id} href={`/#${id}`} onClick={close}>{label}</Link>)}
        </nav>
        <a href="/Rishabh_Bandooni_Resume.pdf" target="_blank" rel="noopener"><span>Resume</span> ↗</a>
      </dialog>
    </div>
  );
}
