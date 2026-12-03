"use client";
import Link from "next/link";
import { useRef } from "react";
import type { Project } from "@/data/site";

/** The project cards: description, numbers and stack in each project's own colours. Screenshots live on the case study pages. */
export function Projects({ projects }: { projects: Project[] }) {
  return (
    <div className="projects">
      {projects.map((p, i) => <Card key={p.slug} p={p} i={i} />)}
    </div>
  );
}

function Card({ p, i }: { p: Project; i: number }) {
  const ref = useRef<HTMLElement>(null);
  // A soft light follows the pointer across the card
  const spot = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <article ref={ref} className="wc" id={`p-${p.slug}`} data-w={p.slug} onPointerMove={spot}>
      <div className="meta">
        <div className="mleft">
          <span className="mono kind">0{i + 1} · {p.kind} · {p.year}</span>
          <h3 className="h3"><Link href={`/work/${p.slug}`}>{p.name}</Link></h3>
          <p className="summary">{p.summary}</p>
        </div>
        <div className="mright">
          <ul className="facts">
            {p.numbers.map((n) => <li key={n.l} className="fact"><b>{n.v}</b><span>{n.l}</span></li>)}
          </ul>
          <div className="tags">{p.stack.slice(0, 4).map((s) => <span key={s}>{s}</span>)}</div>
        </div>
        <div className="pj-act">
          <Link className="go" href={`/work/${p.slug}`}>Read the case study →</Link>
          {p.peek && <a className="go alt" href={p.peek.url} target="_blank" rel="noopener noreferrer">Explore the solar system ↗</a>}
        </div>
      </div>
    </article>
  );
}
