"use client";
import { LazyMotion, domAnimation, useReducedMotion, useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";
import type { Job } from "@/data/site";

/** Jobs on a timeline that lives only in this section; its line fills in as you read. */
export function Timeline({ jobs }: { jobs: Job[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.7"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <LazyMotion features={domAnimation} strict>
    <div className="tl" ref={ref}>
      <m.span className="bar" style={{ scaleY: reduce ? 1 : scaleY }} aria-hidden="true" />
      {jobs.map((j, i) => (
        <div key={j.company} className={`ent reveal${i === 0 ? " now" : ""}`}>
          <article className="card">
            <div className="t">
              <div><h3>{j.company}</h3><p className="sub">{j.role} · {j.place}</p></div>
              <span className="tag">{j.dates}</span>
            </div>
            <p className="l">{j.line}</p>
            <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </article>
        </div>
      ))}
    </div>
    </LazyMotion>
  );
}
