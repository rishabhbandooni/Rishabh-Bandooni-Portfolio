"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/site";
import { prefersReducedMotion } from "@/lib/kit";

const COPY: Record<string, { line: string; stat: [string, string]; cta: string }> = {
  petufit: { line: "Tells you whether to train, go lighter or rest.", stat: ["Syncs", "with Garmin and Google (Fitbit)"], cta: "Try it live" },
  learnit: { line: "Practise interviews with real tests in your browser.", stat: ["52", "weeks of practice"], cta: "Try it live" },
  saanjali: { line: "A 3D solar system made as a birthday gift.", stat: ["NASA data", "shapes the Moon's surface"], cta: "Explore it" },
};

/** One stage, three projects. Tabs or a swipe change the slide, and the page takes on that project's colours. */
export function Stage({ projects }: { projects: Project[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const [on, setOn] = useState(false);
  const moved = useRef(false);

  // The hero's hand switches the stage on with a tap; otherwise it starts once its top passes the middle of the screen
  useEffect(() => {
    const el = stage.current!, start = () => setOn(true);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) start(); }, { rootMargin: "0px 0px -45% 0px" });
    io.observe(el);
    el.addEventListener("reach-tap", start);
    // A link to one project (/#p-learnit) scrolls the track before React is listening, so check where it is now
    track.current!.dispatchEvent(new Event("scroll"));
    return () => { io.disconnect(); el.removeEventListener("reach-tap", start); };
  }, []);

  // World repaints on scroll, so ask it to look again, and ease this one colour change
  useEffect(() => {
    if (!moved.current) return;
    document.body.style.transition = "background-color .5s";
    dispatchEvent(new Event("scroll"));
    const t = setTimeout(() => { document.body.style.transition = ""; }, 550);
    return () => clearTimeout(t);
  }, [at]);

  const onScroll = () => {
    const t = track.current!, i = Math.round(t.scrollLeft / t.clientWidth);
    if (i !== at) { moved.current = true; setAt(i); }
  };
  const go = (i: number) => track.current!.scrollTo({ left: i * track.current!.clientWidth, behavior: prefersReducedMotion() ? "auto" : "smooth" });

  return (
    <div className="stage-box" data-w={projects[at].slug}>
      <div className="stage-tabs" role="group" aria-label="Choose a project">
        {projects.map((p, i) => <button key={p.slug} type="button" aria-pressed={i === at} onClick={() => go(i)}>{p.name}</button>)}
      </div>
      <div className="stage" ref={stage}>
        <div className="stage-track" ref={track} onScroll={onScroll}>
          {projects.map((p, i) => {
            const c = COPY[p.slug];
            return (
              <article key={p.slug} id={`p-${p.slug}`} className={`slide s-${p.slug}${on && i === at ? " on" : ""}`} inert={i !== at}>
                <div className="slide-art">{ART[p.slug]}</div>
                <div className="slide-text">
                  <h3>{p.name}</h3>
                  <p>{c.line}</p>
                  <span className="slide-stat"><b>{c.stat[0]}</b> {c.stat[1]}</span>
                  <div className="slide-act">
                    <a className="btn-live" href={p.peek?.url ?? p.url} target="_blank" rel="noopener noreferrer">{c.cta}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg></a>
                    <Link className="btn-case" href={`/work/${p.slug}`}>Case study</Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const phone = (src: string, alt: string, k: string) => (
  <div className={`ph ${k}`}><Image src={src} alt={alt} width={414} height={897} sizes="260px" /></div>
);

/** Fixed star positions: x, y and size */
const STARS = [[331, 485, 0.8], [404, 333, 0.7], [74, 420, 1.7], [96, 187, 1.7], [59, 465, 1.7], [219, 19, 0.7], [444, 214, 0.7], [246, 46, 1.7], [434, 30, 1.7], [126, 485, 0.8], [645, 321, 1.7], [970, 31, 1.7], [599, 203, 0.7], [999, 113, 0.7], [570, 439, 0.8], [296, 214, 0.8], [553, 60, 1.7], [315, 286, 0.8], [105, 297, 1.7], [654, 96, 1], [99, 280, 0.7], [577, 30, 1.7], [210, 254, 1.7], [437, 397, 1], [476, 299, 1.2], [370, 153, 0.8], [813, 92, 0.8], [83, 294, 1], [537, 253, 1], [746, 229, 1], [623, 37, 0.7], [524, 214, 0.8], [775, 175, 0.8], [955, 250, 1.2], [40, 492, 0.7], [782, 285, 1.7], [808, 448, 1], [348, 355, 1], [608, 254, 1.7], [816, 233, 0.7], [860, 47, 1], [485, 356, 0.7], [62, 374, 1], [662, 295, 1.2], [291, 366, 1.2], [908, 342, 1], [23, 481, 1.2], [363, 86, 1.7], [119, 252, 0.7], [223, 393, 1], [132, 378, 0.8], [407, 200, 1.2], [82, 85, 1.2], [411, 281, 1], [904, 70, 1.2], [884, 281, 1], [723, 212, 1], [699, 452, 1.2], [980, 118, 0.8], [84, 90, 0.8], [237, 337, 0.8], [12, 248, 1.7], [186, 134, 1], [4, 74, 1.2], [547, 189, 1.7], [579, 163, 0.8], [707, 439, 1.7], [973, 316, 0.7], [467, 460, 1.7], [401, 203, 1.2]];

const CODE = [
  <><i>function</i> <u>firstRepeat</u>(values) {"{"}</>,
  <>  <i>const</i> seen = <i>new</i> Set();</>,
  <>  <i>for</i> (<i>const</i> value <i>of</i> values) {"{"}</>,
  <>    <i>if</i> (seen.has(value)) <i>return</i> value;</>,
  <>    seen.add(value);</>,
  <>  {"}"}</>,
  <>  <i>return</i> <i>null</i>;</>,
  <>{"}"}</>,
];

const ART: Record<string, React.ReactNode> = {
  petufit: (
    <>
      {phone("/work/petufit-today.webp", "PetuFit on a good day: Ready to train", "p1")}
      {phone("/work/petufit-workout.webp", "A workout with heart rate and calories from a Garmin watch", "p3")}
      {phone("/work/petufit/01-today.webp", "PetuFit after a short night: Go lighter today", "p2")}
    </>
  ),
  learnit: (
    <div className="ide" role="img" aria-label="LearnIT: a solution to First repeated value is written, run, and passes both tests">
      <div className="ide-bar"><span /><span /><span /><b>First repeated value</b><em>Easy</em></div>
      <pre>{CODE.map((l, i) => <code key={i} style={{ "--i": i } as React.CSSProperties}>{l}</code>)}</pre>
      <div className="ide-run">▷ Run tests</div>
      <div className="ide-out">
        <b>All tests pass.</b>
        <span>✓ firstRepeat([3, 1, 4, 1, 3]) → 1</span>
        <span>✓ firstRepeat([2, 4, 6]) → null</span>
      </div>
    </div>
  ),
  saanjali: (
    <div className="space" role="img" aria-label="The Moon, Earth and Jupiter as they look in Saanjali's Universe">
      <svg className="stars" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {STARS.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} className={i % 4 ? undefined : "tw"} style={i % 4 ? undefined : { animationDelay: `${-(i % 7)}s` }} />)}
      </svg>
      <i className="comet" />
      {[["jupiter", 487], ["moon", 574], ["earth", 300]].map(([n, size]) => (
        <div key={n} className={`orb ${n}`}><div className="orb-in"><Image src={`/work/saanjali/cut-${n}.webp`} alt="" width={+size} height={+size} sizes="(max-width: 899px) 230px, 360px" /></div></div>
      ))}
    </div>
  ),
};
