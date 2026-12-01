"use client";
import Image from "next/image";
import Link from "next/link";
import { LazyMotion, domAnimation, useScroll, useTransform, type MotionValue } from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";
import type { Project } from "@/data/site";

/** A few facts per project, shown in a strip under the screenshots. */
const CHIPS: Record<string, React.ReactNode[]> = {
  petufit: [<><i />Garmin synced · ready to train</>, <>Finds &ldquo;dahi&rdquo; with no internet</>, <>₹0 a month to run</>],
  learnit: [<><i />Answers stay locked until you sign in</>, <>874 automated checks</>, <>52-week plan</>],
  saanjali: [<><i />Moon built from NASA data</>, <>Real 5.145° orbital tilt</>, <>Made for one visitor</>],
};

/** The three project cards. Each opens its case study as its own page. */
export function Projects({ projects }: { projects: Project[] }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <div className="projects">
        {projects.map((p, i) => <Card key={p.slug} p={p} i={i} />)}
      </div>
    </LazyMotion>
  );
}

function Card({ p, i }: { p: Project; i: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  // Parallax: each layer moves at its own speed while the card crosses the screen (switched off in CSS for reduced motion)
  const { scrollYProgress: through } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yA = useTransform(through, [0, 1], [34, -34]);
  const yB = useTransform(through, [0, 1], [-30, 30]);
  const yC = useTransform(through, [0, 1], [12, -12]);

  const spot = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div>
      <Link ref={ref} href={`/work/${p.slug}`} className={`wc${i % 2 ? " flip" : ""}${p.tall ? " tall" : ""}`} id={`p-${p.slug}`} data-w={p.slug}
        onPointerMove={spot}>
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
      </Link>
      {p.peek && (
        <a className="peek" href={p.peek.url} target="_blank" rel="noopener noreferrer">
          <span className="peek-dot" aria-hidden="true" />Locked to one visitor, but the solar system is public: <b>explore it ↗</b>
        </a>
      )}
    </div>
  );
}

function Layer({ y, children, style }: { y: MotionValue<number>; children: React.ReactNode; style?: React.CSSProperties }) {
  return <m.span className="lay" style={{ y, display: "block", ...style }}>{children}</m.span>;
}
