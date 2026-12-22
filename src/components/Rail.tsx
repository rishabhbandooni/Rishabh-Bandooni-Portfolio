"use client";
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion, project, rubber, spring, tracker, type SpringHandle } from "@/lib/kit";

export type Section = { id: string; name: string };

/** The dock only has room for the places people jump to */
const DOCK = ["work", "experience", "skills", "contact"];

/**
 * A reading rail on the left (wide screens) and a dock at the bottom (smaller screens).
 * The dot follows your place; drag it and let go, and it lands on the section the flick points at.
 */
export function Rail({ sections }: { sections: Section[] }) {
  const track = useRef<HTMLDivElement>(null);
  const knob = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const [away, setAway] = useState(true);
  const st = useRef({ y: 0, dragging: false, y0: 0, anim: null as SpringHandle | null, vt: tracker(), lastY: 0, acc: 0, lock: false, t: 0, idle: 0 });

  // A tap on the dock scrolls the page; hold the dock in place until that scroll settles
  const hold = (ms: number) => {
    const s = st.current;
    s.lock = true; s.acc = 0;
    clearTimeout(s.t);
    s.t = window.setTimeout(() => { s.lock = false; }, ms);
  };

  // Show the dock, then tuck it away once the page has been still for a moment
  const show = () => {
    const s = st.current;
    setAway(false);
    clearTimeout(s.idle);
    s.idle = window.setTimeout(() => setAway(true), 2500);
  };

  const go = (i: number) => {
    hold(200);
    const el = document.getElementById(sections[i].id);
    el?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  useEffect(() => {
    const s = st.current;
    const setK = (y: number) => { s.y = y; if (knob.current) knob.current.style.transform = `translateY(${y - 12}px)`; };
    const els = sections.map((x) => document.getElementById(x.id));
    let raf = 0;
    const sync = () => {
      raf = 0;
      const mid = innerHeight * 0.4;
      let i = 0;
      els.forEach((el, k) => { if (el && el.getBoundingClientRect().top <= mid) i = k; });
      const r = els[i]?.getBoundingClientRect();
      const f = r && i < els.length - 1 ? Math.min(1, Math.max(0, (mid - r.top) / r.height)) : 0;
      if (!s.dragging && track.current) setK(((i + f) / (els.length - 1)) * track.current.clientHeight);
      setActive(i);

      // Dock: hidden on the landing screen and while scrolling down; back on the way up, and it stays at the end
      const max = document.documentElement.scrollHeight - innerHeight;
      const y = Math.min(Math.max(scrollY, 0), max);
      const dy = y - s.lastY;
      s.lastY = y;
      if (i === 0) { s.acc = 0; clearTimeout(s.idle); setAway(true); return; }
      if (y > max - 40) { clearTimeout(s.idle); setAway(false); return; }
      if (s.lock) { if (dy) { hold(150); show(); } return; }
      s.acc = dy * s.acc > 0 ? s.acc + dy : dy;
      if (s.acc < -24) show();
      else if (s.acc > 24) { clearTimeout(s.idle); setAway(true); }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(sync); };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    raf = requestAnimationFrame(sync); // first measure after paint, not during load

    const k = knob.current!;
    const down = (e: PointerEvent) => { s.dragging = true; s.anim?.stop(); k.setPointerCapture(e.pointerId); s.y0 = e.clientY - s.y; s.vt.reset(); };
    const move = (e: PointerEvent) => {
      if (!s.dragging || !track.current) return;
      s.vt.add(e.clientY);
      const H = track.current.clientHeight;
      let y = e.clientY - s.y0;
      if (y < 0) y = rubber(y, H); else if (y > H) y = H + rubber(y - H, H);
      setK(y);
    };
    const up = () => {
      if (!s.dragging || !track.current) return;
      const H = track.current.clientHeight, v = s.vt.velocity(), land = s.y + project(v, 0.99) * 0.2;
      const i = Math.max(0, Math.min(els.length - 1, Math.round((land / H) * (els.length - 1))));
      s.anim = spring({ from: s.y, to: (i / (els.length - 1)) * H, velocity: v, response: 0.4, damping: 0.85, eps: 0.3, onUpdate: setK, onDone: () => { s.dragging = false; } });
      go(i);
    };
    k.addEventListener("pointerdown", down);
    k.addEventListener("pointermove", move);
    k.addEventListener("pointerup", up);
    k.addEventListener("pointercancel", up);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      k.removeEventListener("pointerdown", down);
      k.removeEventListener("pointermove", move);
      k.removeEventListener("pointerup", up);
      k.removeEventListener("pointercancel", up);
      cancelAnimationFrame(raf);
      clearTimeout(s.t);
      clearTimeout(s.idle);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sections]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); go(Math.min(sections.length - 1, active + 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); go(Math.max(0, active - 1)); }
  };

  return (
    <>
      <nav className="rail" aria-label="Sections">
        <div className="track" ref={track}>
          {sections.map((s, i) => (
            <button key={s.id} type="button" className={`mark${i === active ? " on" : ""}`} style={{ top: `${(i / (sections.length - 1)) * 100}%` }}
              onClick={() => go(i)} aria-current={i === active ? "true" : undefined}>{s.name}</button>
          ))}
          <span className="knob" ref={knob} role="slider" tabIndex={0} aria-label="Section" aria-valuemin={1} aria-valuemax={sections.length}
            aria-valuenow={active + 1} aria-valuetext={sections[active].name} onKeyDown={onKey} />
        </div>
      </nav>
      <nav className={`dock${away ? " away" : ""}`} aria-label="Sections">
        {sections.map((s, i) => DOCK.includes(s.id) && (
          <button key={s.id} type="button" className={i === active ? "on" : ""} onClick={() => { show(); go(i); }} aria-current={i === active ? "true" : undefined}>{s.name}</button>
        ))}
      </nav>
    </>
  );
}
