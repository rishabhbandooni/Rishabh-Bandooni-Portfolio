"use client";
import Image from "next/image";
import Link from "next/link";
import { LazyMotion, domAnimation, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import * as m from "motion/react-m";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Project } from "@/data/site";
import { project as projectFlick, spring, tracker, type SpringHandle } from "@/lib/kit";
import { mixPalette, paint, palette } from "@/lib/worlds";
import { isDark } from "@/lib/theme";

// The case study only loads when someone opens one
const CaseContent = dynamic(() => import("./CaseContent").then((x) => x.CaseContent), { ssr: false });

/** A few facts per project, shown in a strip under the screenshots. */
const CHIPS: Record<string, React.ReactNode[]> = {
  petufit: [<><i />Garmin synced · ready to train</>, <>Finds &ldquo;dahi&rdquo; with no internet</>, <>₹0 a month to run</>],
  learnit: [<><i />Answers stay locked until you sign in</>, <>874 automated checks</>, <>52-week plan</>],
  saanjali: [<><i />Moon built from NASA data</>, <>Real 5.145° orbital tilt</>, <>Made for one visitor</>],
};

export function Projects({ projects }: { projects: Project[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const back = useRef<HTMLElement | null>(null);
  return (
    <LazyMotion features={domAnimation} strict>
      <div className="projects">
        {projects.map((p, i) => (
          <Card key={p.slug} p={p} i={i} onOpen={(el) => { back.current = el; setOpen(i); }} />
        ))}
      </div>
      <CaseSheet projects={projects} open={open} setOpen={setOpen} back={back} />
    </LazyMotion>
  );
}

function Card({ p, i, onOpen }: { p: Project; i: number; onOpen: (el: HTMLElement) => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  // Parallax: each layer moves at its own speed while the card crosses the screen
  const { scrollYProgress: through } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // Entrance: the card rises and settles as it comes in
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ["start end", "start 0.6"] });
  const yA = useTransform(through, [0, 1], reduce ? [0, 0] : [34, -34]);
  const yB = useTransform(through, [0, 1], reduce ? [0, 0] : [-30, 30]);
  const yC = useTransform(through, [0, 1], reduce ? [0, 0] : [12, -12]);
  const opacity = useTransform(enter, [0, 1], reduce ? [1, 1] : [0.35, 1]);
  const scale = useTransform(enter, [0, 1], reduce ? [1, 1] : [0.955, 1]);
  const lift = useTransform(enter, [0, 1], reduce ? [0, 0] : [60, 0]);

  const spot = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <m.div style={{ opacity, scale, y: lift }}>
      <button ref={ref} type="button" className={`wc${i % 2 ? " flip" : ""}${p.tall ? " tall" : ""}`} id={`p-${p.slug}`} data-w={p.slug}
        onPointerMove={spot} onClick={() => onOpen(ref.current!)}>
        <span className="pic" style={{ background: p.tone }}>
          <span className="devices">
            {p.tall ? (
              <span className="phones">
                {p.imgs.map((s, k) => (
                  <Layer key={s.src} y={k ? yB : yA}><Image src={s.src} width={s.w} height={s.h} alt={s.alt} sizes="180px" /></Layer>
                ))}
              </span>
            ) : (
              <Layer y={yA} style={{ width: "100%", display: "grid", placeItems: "center" }}>
                <span className="browser">
                  <span className="bar"><i /><i /><i /><span>{p.host}</span></span>
                  <Image src={p.imgs[0].src} width={p.imgs[0].w} height={p.imgs[0].h} alt={p.imgs[0].alt} sizes="(max-width: 860px) 90vw, 560px" />
                </span>
              </Layer>
            )}
          </span>
          <m.span className="chips" style={{ y: yC }}>
            {CHIPS[p.slug]?.map((c, k) => <span key={k} className={`fchip${p.slug === "learnit" ? " light" : ""}`}>{c}</span>)}
          </m.span>
        </span>
        <span className="meta">
          <span className="mleft">
            <span className="mono" style={{ color: "var(--mute)" }}>0{i + 1} · {p.kind} · {p.year}</span>
            <span className="h3">{p.name}</span>
            <span className="hook">{p.hook}</span>
            <span className="l" style={{ color: "var(--ink2)", fontSize: 15.5 }}>{p.line}</span>
            <span className="go">Read the case study →</span>
          </span>
          <span className="mright">
            <span className="facts" role="list">
              {p.numbers.map((n) => <span role="listitem" key={n.l} className="fact"><b>{n.v}</b><span>{n.l}</span></span>)}
            </span>
            <span className="tags">{p.stack.slice(0, 4).map((s) => <span key={s}>{s}</span>)}</span>
          </span>
        </span>
      </button>
    </m.div>
  );
}

function Layer({ y, children, style }: { y: MotionValue<number>; children: React.ReactNode; style?: React.CSSProperties }) {
  return <m.span className="lay" style={{ y, display: "block", ...style }}>{children}</m.span>;
}

/** The case study rises from the bottom on a spring; drag the handle down (or flick) to send it back. */
function CaseSheet({ projects, open, setOpen, back }: {
  projects: Project[]; open: number | null; setOpen: (i: number | null) => void; back: React.RefObject<HTMLElement | null>;
}) {
  const sheet = useRef<HTMLDivElement>(null);
  const prog = useRef<HTMLSpanElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const st = useRef({ y: 1, anim: null as SpringHandle | null });
  const [shown, setShown] = useState<number | null>(null);
  const [rootEl, setRootEl] = useState<HTMLElement | null>(null);
  // What's on the sheet: follows `open`, and stays put while the sheet slides away
  if (open !== null && open !== shown) setShown(open);

  const setY = useCallback((v: number) => {
    st.current.y = v;
    const el = sheet.current;
    if (!el) return;
    el.style.transform = `translateY(${v * 100}%)`;
    el.style.borderRadius = v > 0.002 ? "28px 28px 0 0" : "0";
  }, []);

  const close = useCallback((velocity = 0) => {
    const s = st.current;
    s.anim?.stop();
    document.body.style.overflow = "";
    s.anim = spring({ from: s.y, to: 1, velocity, response: 0.42, eps: 0.001, onUpdate: setY, onDone: () => {
      if (sheet.current) sheet.current.style.visibility = "hidden";
      setShown(null);
      back.current?.focus({ preventScroll: true });
    } });
    setOpen(null);
  }, [back, setOpen, setY]);

  // Open (or swap to another case while open)
  useEffect(() => {
    if (open === null) return;
    const el = sheet.current!, s = st.current;
    const dark = isDark();
    const pal = palette(projects[open].slug, dark);
    paint(el, mixPalette(pal, pal, 0)); // the sheet wears the project's colours; the page behind stays as it is
    el.scrollTop = 0;
    if (s.y < 1) return;
    el.style.visibility = "visible";
    document.body.style.overflow = "hidden";
    s.anim?.stop();
    s.anim = spring({ from: s.y, to: 0, response: 0.5, eps: 0.001, onUpdate: setY });
    requestAnimationFrame(() => closeBtn.current?.focus({ preventScroll: true }));
  }, [open, projects, setY]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && st.current.y < 1) close(); };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [close]);

  // Drag the handle: follows the finger, and the release velocity decides
  const drag = useRef({ y0: null as number | null, vt: tracker() });
  const onDown = (e: React.PointerEvent<HTMLSpanElement>) => {
    st.current.anim?.stop();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current.y0 = e.clientY - st.current.y * innerHeight;
    drag.current.vt.reset();
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (d.y0 === null) return;
    d.vt.add(e.clientY);
    setY(Math.max(0, (e.clientY - d.y0) / innerHeight));
  };
  const onUp = () => {
    const d = drag.current;
    if (d.y0 === null) return;
    d.y0 = null;
    const v = d.vt.velocity() / innerHeight;
    if (st.current.y + projectFlick(v * innerHeight, 0.99) / innerHeight > 0.3) close(v);
    else st.current.anim = spring({ from: st.current.y, to: 0, velocity: v, response: 0.4, damping: 0.85, eps: 0.001, onUpdate: setY });
  };

  const p = shown === null ? null : projects[shown];
  const n = shown === null ? 0 : (shown + 1) % projects.length;
  return (
    <div className="case" ref={(el) => { sheet.current = el; if (el !== rootEl) setRootEl(el); }} role="dialog" aria-modal="true"
      aria-labelledby={p ? `title-${p.slug}` : undefined} aria-hidden={p ? undefined : true}
      onScroll={(e) => { const t = e.currentTarget; if (prog.current) prog.current.style.transform = `scaleX(${t.scrollTop / (t.scrollHeight - t.clientHeight || 1)})`; }}>
      <div className="cbar">
        <span className="mono" style={{ color: "var(--mute)" }}>{shown === null ? "" : `0${shown + 1} / 0${projects.length} · Case file`}</span>
        <span className="handle" aria-hidden="true" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} />
        <span className="acts">
          {p && <Link className="btn x" href={`/work/${p.slug}`} prefetch={false}>Own page ↗</Link>}
          <button type="button" className="btn x" ref={closeBtn} onClick={() => close()}>Close</button>
        </span>
        <span className="cprog" ref={prog} />
      </div>
      {p && (
        <CaseContent key={p.slug} p={p} index={shown!} root={rootEl}
          next={<button type="button" className="nextf" onClick={() => setOpen(n)}><small>Next case</small><span>{projects[n].name} →</span></button>} />
      )}
    </div>
  );
}
