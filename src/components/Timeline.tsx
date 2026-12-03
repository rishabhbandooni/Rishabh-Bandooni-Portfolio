"use client";
import { LazyMotion, domAnimation, useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";
import { useRef, useState } from "react";
import type { Job } from "@/data/site";

/**
 * Jobs on a timeline whose line fills in as you read. Each role shows the company with its dates, the role and
 * the place; opening it shows the summary and what I built there. The newest role starts open.
 */
export function Timeline({ jobs }: { jobs: Job[] }) {
  const ref = useRef<HTMLDivElement>(null);
  // The newest role starts open; the rest start closed
  const [open, setOpen] = useState<Record<string, boolean>>(() => (jobs[0] ? { [jobs[0].company]: true } : {}));
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.7"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <LazyMotion features={domAnimation} strict>
    <div className="tl" ref={ref}>
      <m.span className="bar" style={{ scaleY }} aria-hidden="true" />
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
    </LazyMotion>
  );
}
