"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/site";
import { prefersReducedMotion, spring } from "@/lib/kit";

const pad = (n: number) => String(n + 1).padStart(2, "0");
const TOC = [["problem", "Problem"], ["features", "What it does"], ["decisions", "Challenges"], ["numbers", "Numbers"], ["check", "Check it"], ["next", "What's next"]] as const;

/** The full case study in a ledger style: problem, decision log with gains and costs, numbers, things to verify. */
export function CaseContent({ p, index, root, next }: {
  p: Project;
  index: number;
  /** The element that scrolls (the sheet), or null for the page itself. */
  root: HTMLElement | null;
  next: React.ReactNode;
}) {
  const body = useRef<HTMLDivElement>(null);
  const eager = root === null; // on its own page the screenshot is the main thing on screen
  const [on, setOn] = useState<string>("problem");
  const [ticked, setTicked] = useState<boolean[]>(() => p.proof.map(() => false));
  const [prevSlug, setPrevSlug] = useState(p.slug);
  if (prevSlug !== p.slug) { setPrevSlug(p.slug); setTicked(p.proof.map(() => false)); setOn("problem"); }

  // Contents follow your reading position
  useEffect(() => {
    const secs = body.current!.querySelectorAll("section[id]");
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setOn(e.target.id.split("-")[0]); }), { root, rootMargin: "-35% 0px -60% 0px" });
    secs.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [root, p.slug]);

  // Numbers count up the first time they're seen (plain integers only; "5.145°" stays as written)
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const els = [...body.current!.querySelectorAll<HTMLElement>("[data-count]")];
    const ios: IntersectionObserver[] = [];
    const anims: { stop(): void }[] = [];
    els.forEach((b) => {
      const raw = b.dataset.count!, m = raw.match(/[\d,]+/);
      if (!m || /\d\.\d/.test(raw)) return;
      const t = +m[0].replace(/,/g, "");
      b.textContent = raw.replace(m[0], "0");
      const io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        anims.push(spring({ from: 0, to: t, response: 1, eps: 0.5, onUpdate: (v) => (b.textContent = raw.replace(m[0], Math.round(v).toLocaleString("en-IN"))) }));
      }, { root });
      io.observe(b);
      ios.push(io);
    });
    return () => { ios.forEach((io) => io.disconnect()); anims.forEach((a) => a.stop()); els.forEach((b) => (b.textContent = b.dataset.count!)); };
  }, [root, p.slug]);

  const jump = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(`${id}-${p.slug}`)?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return (
    <div className="wrap" ref={body}>
      <header className="ch">
        <span className="kick mono">{p.kind} · {p.year}</span>
        <h1 id={`title-${p.slug}`}>{p.name}</h1>
        <p className="hook">{p.hook}</p>
        <p className="lede">{p.line}</p>
        <dl>
          <div><dt>Role</dt><dd>{p.role}</dd></div>
          <div><dt>Live</dt><dd><a href={p.url} target="_blank" rel="noopener noreferrer">{p.host} ↗</a>{p.peek && <span className="dd-note"> · private, behind a gate</span>}</dd></div>
          {p.peek && <div><dt>Public preview</dt><dd><a href={p.peek.url} target="_blank" rel="noopener noreferrer">{p.peek.host} ↗</a><span className="dd-note"> · the solar system, open to everyone</span></dd></div>}
          <div><dt>Stack</dt><dd>{p.stack.join(", ")}</dd></div>
        </dl>
      </header>
      <div className="chero" style={{ background: p.tone }}>
        {p.tall ? (
          <div className="cphones">{p.imgs.map((s) => <Image key={s.src} src={s.src} width={s.w} height={s.h} alt={s.alt} sizes="200px" loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} />)}</div>
        ) : (
          <Image src={p.imgs[0].src} width={p.imgs[0].w} height={p.imgs[0].h} alt={p.imgs[0].alt} sizes="(max-width: 860px) 90vw, 900px" loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} />
        )}
      </div>
      <div className="cbody">
        <nav className="toc" aria-label="On this page">
          {TOC.map(([id, label]) => <a key={id} href={`#${id}-${p.slug}`} className={on === id ? "on" : ""} onClick={jump(id)}>{label}</a>)}
        </nav>
        <div className="cs">
          <section id={`problem-${p.slug}`}>
            <h2>The problem</h2>
            <p className="p">{p.problem}</p>
            <p className="p" style={{ marginTop: 12 }}>{p.built}</p>
          </section>
          {p.features && (
            <section id={`features-${p.slug}`}>
              <h2>What it does</h2>
              <div className="feats">
                {p.features.map((f) => <div className="feat" key={f.t}><h3>{f.t}</h3><p>{f.d}</p></div>)}
              </div>
            </section>
          )}
          <section id={`decisions-${p.slug}`}>
            <h2>Challenges and decisions</h2>
            <p className="p sub-p">What was hard, how I solved it, and what each choice gained and cost.</p>
            {p.decisions.map((d, k) => (
              <div className="entry" key={d.q}>
                <span className="id">#{pad(k)}</span>
                <h3>{d.q}</h3>
                <p className="p">{d.a}</p>
                <div className="diff">
                  <div className="add"><span>+</span><span>{d.gain}</span></div>
                  <div className="del"><span>−</span><span>{d.cost}</span></div>
                </div>
              </div>
            ))}
          </section>
          <section id={`numbers-${p.slug}`}>
            <h2>By the numbers</h2>
            <div className="nums">{p.numbers.map((x) => <div key={x.l}><b data-count={x.v}>{x.v}</b><span>{x.l}</span></div>)}</div>
          </section>
          <section id={`check-${p.slug}`}>
            <h2>Check it yourself</h2>
            <ul className="check">
              {p.proof.map((t, k) => (
                <li key={t}>
                  <button type="button" aria-pressed={ticked[k] ?? false} onClick={() => setTicked((a) => a.map((v, j) => (j === k ? !v : v)))}>
                    <span className="bx"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9" /></svg></span>
                    <span className="t">{t}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
          <section id={`next-${p.slug}`}>
            <h2>What&rsquo;s next</h2>
            <p className="p">{p.next}</p>
          </section>
          {next}
        </div>
      </div>
      <span className="sr-only">Case {pad(index)}</span>
    </div>
  );
}
