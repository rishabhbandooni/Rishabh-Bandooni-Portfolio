"use client";
import { useEffect, useRef, useState } from "react";
import type { CraftItem } from "@/data/site";

const PHRASES = ["fast load times", "reliable state management", "accessible interfaces"];

/** The belief, lit word by word as it comes into view, beside four short stories drawn as blueprints. */
export function Craft({ belief, items }: { belief: string; items: CraftItem[] }) {
  const words = belief.split(" ");
  // Which words belong to the three phrases, so they get the accent and an underline that draws in.
  const key = new Set<number>();
  PHRASES.forEach((ph) => {
    const pw = ph.split(" ");
    for (let i = 0; i + pw.length <= words.length; i++) {
      if (pw.every((w, k) => words[i + k].replace(/[^\w]/g, "").toLowerCase() === w)) pw.forEach((_, k) => key.add(i + k));
    }
  });

  const line = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const p = line.current!;
    let on = false, raf = 0;
    const paint = () => {
      raf = 0;
      const r = p.getBoundingClientRect();
      p.style.setProperty("--p", Math.min(1, Math.max(0, (innerHeight * 0.9 - r.top) / (innerHeight * 0.6))).toFixed(3));
    };
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) paint(); });
    io.observe(p);
    const onScroll = () => { if (on && !raf) raf = requestAnimationFrame(paint); };
    addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div className="wrap craft-in" data-enter>
      <div className="belief">
        <h2 className="kick mono">How I work</h2>
        <p ref={line} style={{ "--n": words.length } as React.CSSProperties}>
          {words.map((w, i) => (
            <span key={i}><span className={`w${key.has(i) ? " k" : ""}`} style={{ "--i": i } as React.CSSProperties}>{w}</span>{i < words.length - 1 ? " " : ""}</span>
          ))}
        </p>
        <p className="note-line">What that looks like in real work. Pick a story to see how it fits together.</p>
      </div>
      <Blueprint items={items} />
    </div>
  );
}

type V = React.CSSProperties & Record<`--${string}`, string | number>;
const d = (sec: number, len?: number): V => (len ? { "--d": `${sec}s`, "--len": len } : { "--d": `${sec}s` });

/* Each story as a small system diagram that sketches itself */
function Diagram({ i }: { i: number }) {
  if (i === 0) return (
    <svg viewBox="0 0 420 240" role="img" aria-label="Three brands flow through validated config into one codebase">
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <rect className="bx" x="14" y={22 + k * 72} width="104" height="44" rx="10" style={d(k * 0.12)} />
          <text x="30" y={49 + k * 72} style={d(0.3 + k * 0.12)}>Brand {"ABC"[k]}</text>
          <path className="ln" d={`M118 ${44 + k * 72} C 160 ${44 + k * 72}, 160 120, 196 120`} style={d(0.4 + k * 0.1, 140)} />
        </g>
      ))}
      <rect className="bx" x="196" y="92" width="92" height="56" rx="10" style={d(0.7)} />
      <text x="208" y="116" style={d(0.9)}>config</text><text x="208" y="134" style={d(1)}>+ Zod</text>
      <path className="ln" d="M288 120 H 318" style={d(1, 30)} />
      <rect className="bx" x="318" y="78" width="90" height="84" rx="12" style={d(1.05)} />
      <text x="330" y="114" style={d(1.3)}>one</text><text x="330" y="132" style={d(1.35)}>codebase</text>
    </svg>
  );
  if (i === 1) return (
    <svg viewBox="0 0 420 240" role="img" aria-label="A pull request passes Vitest, end-to-end and visual checks before merging">
      <path className="ln" d="M30 120 H 390" style={d(0.1, 360)} />
      {["PR", "Vitest", "E2E", "Visual", "Merge"].map((l, k) => (
        <g key={l}>
          <circle className="bx" cx={30 + k * 90} cy="120" r="20" style={d(0.2 + k * 0.15)} />
          <text x={30 + k * 90} y={k % 2 ? 168 : 82} textAnchor="middle" style={d(0.4 + k * 0.15)}>{l}</text>
        </g>
      ))}
      <circle className="dot" r="6" style={{ offsetPath: "path('M30 120 H 390')" }} />
    </svg>
  );
  if (i === 3) return (
    <svg viewBox="0 0 420 240" role="img" aria-label="My spec goes to several agents, their work goes through tests, and I decide what ships">
      <rect className="bx" x="14" y="96" width="84" height="48" rx="10" style={d(0)} /><text x="30" y="124" style={d(0.3)}>My spec</text>
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <path className="ln" d={`M98 120 C 122 120, 118 ${48 + k * 72}, 142 ${48 + k * 72}`} style={d(0.3 + k * 0.1, 110)} />
          <rect className="bx" x="142" y={28 + k * 72} width="74" height="40" rx="10" style={d(0.45 + k * 0.12)} /><text x="158" y={52 + k * 72} style={d(0.7 + k * 0.12)}>Agent</text>
          <path className="ln" d={`M216 ${48 + k * 72} C 240 ${48 + k * 72}, 234 120, 258 120`} style={d(0.8 + k * 0.1, 110)} />
        </g>
      ))}
      <rect className="bx" x="258" y="96" width="66" height="48" rx="10" style={d(1)} /><text x="273" y="124" style={d(1.2)}>Tests</text>
      <path className="ln" d="M324 120 H 346" style={d(1.25, 22)} />
      <rect className="bx" x="346" y="92" width="62" height="56" rx="12" style={d(1.3)} /><text x="357" y="124" style={d(1.5)}>I ship</text>
    </svg>
  );
  return (
    <svg viewBox="0 0 420 240" role="img" aria-label="Four Lighthouse scores fill to 90 plus">
      {["Perf", "A11y", "Best", "SEO"].map((l, k) => (
        <g key={l} transform={`translate(${60 + k * 100} 108)`}>
          <circle className="gauge g0" r="28" />
          <circle className="gauge g1" r="28" transform="rotate(-90)" style={d(0.2 + k * 0.15)} />
          <text y="5" textAnchor="middle" className="gv" style={d(0.6 + k * 0.15)}>90+</text>
          <text y="60" textAnchor="middle" style={d(0.5 + k * 0.15)}>{l}</text>
        </g>
      ))}
    </svg>
  );
}

/** Four stories as blueprints: pick a tab and its diagram draws itself beside the story. */
function Blueprint({ items }: { items: CraftItem[] }) {
  const [at, setAt] = useState(0);
  const [seen, setSeen] = useState(false);
  const sheet = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => { // the first drawing starts when the sheet comes into view
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(sheet.current!);
    return () => io.disconnect();
  }, []);
  const go = (k: number) => { const n = (k + items.length) % items.length; setAt(n); setSeen(true); tabs.current[n]?.focus(); };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(at + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(at - 1); }
  };
  const w = items[at];
  return (
    <div className="blueprint">
      <div className="bp-tabs" role="tablist" aria-label="Senior-level work" onKeyDown={onKey}>
        {items.map((it, k) => (
          <button key={it.area} ref={(el) => { tabs.current[k] = el; }} role="tab" id={`bp-tab-${k}`} aria-selected={k === at} aria-controls="bp-panel"
            tabIndex={k === at ? 0 : -1} onClick={() => { setAt(k); setSeen(true); }}>{it.area}</button>
        ))}
      </div>
      <div className="bp-body" id="bp-panel" role="tabpanel" aria-labelledby={`bp-tab-${at}`}>
        <div className={`bp-sheet${seen ? " draw" : ""}`} ref={sheet} key={`s${at}`}><Diagram i={at} /></div>
        <div className="bp-text" key={`t${at}`}>
          <span className="area mono">{String(at + 1).padStart(2, "0")} · {w.area}</span>
          <h3>{w.title}</h3>
          <p>{w.body}</p>
          <p className="bp-stat"><b>{w.big}</b> {w.unit} <span>· {w.sub}</span></p>
        </div>
      </div>
    </div>
  );
}
