"use client";
import { useEffect, useRef, useState } from "react";
import type { Job } from "@/data/site";

/**
 * Jobs on a timeline whose line fills in as you read. Each role shows the company with its dates, the role and
 * the place; opening it shows the summary and what I built there. The newest role starts open.
 */
export function Timeline({ jobs }: { jobs: Job[] }) {
  const ref = useRef<HTMLDivElement>(null);
  // The newest role starts open; the rest start closed
  const [open, setOpen] = useState<Record<string, boolean>>(() => (jobs[0] ? { [jobs[0].company]: true } : {}));
  const bar = useRef<HTMLSpanElement>(null);
  // The line fills as the timeline passes the 70% mark of the screen. It follows the same spring the animation library
  // used (stiffness 140, damping 30), so it keeps its momentum and re-targets smoothly as you scroll in either direction.
  useEffect(() => {
    const el = ref.current!, line = bar.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const K = 140, C = 30;
    let x = 0, v = 0, target = 0, raf = 0, last = 0;
    const measure = () => {
      const r = el.getBoundingClientRect();
      target = Math.min(1, Math.max(0, (innerHeight * 0.7 - r.top) / Math.max(1, r.height)));
    };
    const paint = () => { line.style.transform = `scaleY(${x.toFixed(4)})`; };
    const step = (now: number) => {
      raf = 0;
      const dt = Math.min(0.064, (now - last) / 1000);
      last = now;
      for (let t = dt; t > 0; ) {
        const h = Math.min(t, 1 / 240); // fixed sub-steps keep the spring stable
        v += (-K * (x - target) - C * v) * h;
        x += v * h;
        t -= h;
      }
      paint();
      if (Math.abs(x - target) > 0.0005 || Math.abs(v) > 0.0005) raf = requestAnimationFrame(step);
      else { x = target; v = 0; paint(); }
    };
    const kick = () => {
      measure();
      if (reduced) { x = target; v = 0; paint(); return; }
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); }
    };
    addEventListener("scroll", kick, { passive: true });
    addEventListener("resize", kick);
    kick();
    return () => { removeEventListener("scroll", kick); removeEventListener("resize", kick); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className="tl" ref={ref}>
      <span className="bar" ref={bar} aria-hidden="true" />
      {jobs.map((j, i) => {
        const on = !!open[j.company];
        const body = `job-${i}`;
        return (
          <div key={j.company} className={`ent${i === 0 ? " now" : ""}${on ? " open" : ""}`}>
            <article className="card">
              <h3 className="jh">
                <button type="button" className="jbtn" aria-expanded={on} aria-controls={body} onClick={() => setOpen((o) => ({ ...o, [j.company]: !o[j.company] }))}>
                  <span className="jl">
                    <span className="jtop"><span className="co">{j.company}</span><span className="tag"><span className="d-full">{j.dates}</span><span className="d-short">{j.dates.replace(/[A-Z][a-z]{2} /g, "")}</span></span></span>
                    <span className="sub">{j.role} · {j.place}</span>
                  </span>
                  <span className="chev" aria-hidden="true" />
                </button>
              </h3>
              <div className="jbody" id={body} hidden={!on}>
                <p className="l">{j.line}</p>
                <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </article>
          </div>
        );
      })}
    </div>
  );
}
