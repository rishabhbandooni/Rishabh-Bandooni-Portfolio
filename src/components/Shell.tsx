"use client";
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/kit";

type Seg = { t: string; c?: "p" | "hl" | "mu" | "ok" | "bl" | "am" | "pk" };
type Line = { id: number; segs: Seg[]; typing?: boolean };

const COMMANDS = ["whoami", "work", "stack", "contact", "resume", "help", "clear"] as const;

/** What each command prints. Plain data, rendered as text, so nothing typed is ever treated as HTML. */
const OUT: Record<string, Seg[][]> = {
  help: [[{ t: "commands: ", c: "mu" }, { t: "whoami · work · stack · contact · resume · clear", c: "hl" }]],
  whoami: [
    [{ t: "Rishabh Bandooni", c: "hl" }, { t: ", Senior Frontend Engineer" }],
    [{ t: "5+ years · React, Next.js, TypeScript · Delhi NCR", c: "mu" }],
    [{ t: "● ", c: "ok" }, { t: "Frontend at Sigma World, open to senior roles" }],
  ],
  work: [
    [{ t: "petufit/   ", c: "bl" }, { t: "fitness and nutrition app, synced with 4 watch brands" }],
    [{ t: "learnit/   ", c: "bl" }, { t: "52-week interview prep, answers locked on the server" }],
    [{ t: "saanjali/  ", c: "bl" }, { t: "a 3D solar system with a Moon built from NASA data" }],
    [{ t: "→ taking you to the work…", c: "mu" }],
  ],
  stack: [
    [{ t: "core     ", c: "am" }, { t: "React · Next.js · TypeScript · CSS" }],
    [{ t: "quality  ", c: "am" }, { t: "Playwright · Vitest · visual regression" }],
    [{ t: "speed    ", c: "am" }, { t: "SSR · code splitting · Lighthouse 90+" }],
    [{ t: "ai       ", c: "am" }, { t: "multi-agent workflows, on my spec, behind tests" }],
  ],
  contact: [
    [{ t: "bandooni.rishabh99@gmail.com", c: "hl" }],
    [{ t: "linkedin.com/in/rishabh-bandooni · github.com/rishabhbandooni", c: "mu" }],
  ],
  resume: [[{ t: "✓ ", c: "ok" }, { t: "opening resume.pdf" }]],
};

/** A small working terminal: it introduces me once, then visitors can type or tap commands. */
export function Shell() {
  const [lines, setLines] = useState<Line[]>([{ id: 0, segs: [{ t: "Last login: today · type ", c: "mu" }, { t: "help", c: "hl" }, { t: " or tap a command", c: "mu" }] }]);
  const [value, setValue] = useState("");
  const body = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const next = useRef(1);
  const hist = useRef<string[]>([]);
  const hi = useRef(0);

  useEffect(() => { const b = body.current; if (b) b.scrollTop = b.scrollHeight; }, [lines]);

  const wait = (ms: number) => new Promise((r) => setTimeout(r, prefersReducedMotion() ? 0 : ms));
  const push = (segs: Seg[], typing = false) => { const id = next.current++; setLines((l) => [...l, { id, segs, typing }]); return id; };
  const patch = (id: number, segs: Seg[], typing = false) => setLines((l) => l.map((x) => (x.id === id ? { ...x, segs, typing } : x)));

  async function run(raw: string, typed: boolean) {
    if (busy.current) return;
    busy.current = true;
    const cmd = raw.trim().toLowerCase().slice(0, 60);
    // Each command starts on a clean screen, so only its own output is shown
    const id = next.current++;
    setLines([{ id, segs: [{ t: "$ ", c: "p" }], typing: typed }]);
    if (typed) for (let k = 0; k <= cmd.length; k++) { patch(id, [{ t: "$ ", c: "p" }, { t: cmd.slice(0, k), c: "hl" }], true); await wait(55); }
    patch(id, [{ t: "$ ", c: "p" }, { t: cmd, c: "hl" }]);
    if (cmd === "clear") { setLines([]); busy.current = false; return; }
    await wait(120);
    const out = OUT[cmd] ?? [[{ t: "command not found: ", c: "pk" }, { t: cmd }, { t: " · try help", c: "mu" }]];
    for (const l of out) { push(l); await wait(70); }
    if (cmd) { hist.current.push(cmd); hi.current = hist.current.length; }
    busy.current = false;
    if (cmd === "work") { await wait(500); document.getElementById("work")?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" }); }
    if (cmd === "resume") window.open("/resume.pdf", "_blank", "noopener");
  }

  // Introduce myself once, when the terminal is first on screen
  useEffect(() => {
    const el = body.current!;
    let t: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); t = setTimeout(() => run("whoami", true), 700); } }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(t); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const h = hist.current;
    if (e.key === "ArrowUp" && h.length) { e.preventDefault(); hi.current = Math.max(0, hi.current - 1); setValue(h[hi.current]); }
    if (e.key === "ArrowDown") { e.preventDefault(); hi.current = Math.min(h.length, hi.current + 1); setValue(h[hi.current] ?? ""); }
  };

  return (
    <div className="shell">
      <div className="sh-bar" aria-hidden="true"><i /><i /><i /><span>rishabh@portfolio: ~</span></div>
      <div className="sh-body" ref={body} role="log" aria-live="polite" aria-label="Terminal output">
        {lines.map((l) => (
          <div className="sh-line" key={l.id}>
            {l.segs.map((s, k) => <span key={k} className={s.c ? `sh-${s.c}` : undefined}>{s.t}</span>)}
            {l.typing && <span className="sh-caret" aria-hidden="true" />}
          </div>
        ))}
      </div>
      <form className="sh-form" onSubmit={(e) => { e.preventDefault(); const v = value; setValue(""); if (v.trim()) run(v, false); }}>
        <span className="sh-p" aria-hidden="true">$</span>
        <input value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={onKey} aria-label="Type a command, for example help"
          placeholder="type help" autoComplete="off" autoCapitalize="off" spellCheck={false} maxLength={60} enterKeyHint="send" />
      </form>
      <div className="sh-cmds">
        {COMMANDS.map((c) => <button key={c} type="button" onClick={() => run(c, true)}>{c}</button>)}
      </div>
    </div>
  );
}
