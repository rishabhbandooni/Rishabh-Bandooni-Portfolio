"use client";
import { LazyMotion, domAnimation } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion, spring } from "@/lib/kit";

const PHRASES = ["how fast it loads", "state that never lies", "still work with a keyboard"];

/** The belief, lit word by word as you scroll, then three small proofs you can poke at. */
export function Craft({ belief }: { belief: string }) {
  const words = belief.split(" ");
  // Which words belong to the three phrases, so they get the accent and an underline that draws in.
  const key = new Set<number>();
  PHRASES.forEach((ph) => {
    const pw = ph.split(" ");
    for (let i = 0; i + pw.length <= words.length; i++) {
      if (pw.every((w, k) => words[i + k].replace(/[^\w]/g, "").toLowerCase() === w)) pw.forEach((_, k) => key.add(i + k));
    }
  });

  const sec = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = sec.current!, p = line.current!;
    const wide = matchMedia("(min-width: 961px)");
    let on = false, raf = 0;
    const paint = () => {
      raf = 0;
      const vh = innerHeight;
      let t: number;
      if (wide.matches) { // the sentence stays put beside the cards; it lights up as the cards scroll past
        const r = el.getBoundingClientRect();
        t = (vh * 0.7 - r.top) / Math.max(1, r.height - vh * 0.35);
      } else { // stacked on phones: lights up as the sentence itself crosses the screen
        const r = p.getBoundingClientRect();
        t = (vh * 0.9 - r.top) / (vh * 0.6);
      }
      p.style.setProperty("--p", Math.min(1, Math.max(0, t)).toFixed(3));
    };
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) paint(); });
    io.observe(el);
    const onScroll = () => { if (on && !raf) raf = requestAnimationFrame(paint); };
    addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div className="wrap craft-in" ref={sec}>
      <div className="belief">
            <h2 className="kick mono">How I work</h2>
            <p ref={line} style={{ "--n": words.length } as React.CSSProperties}>
              {words.map((w, i) => (
                <span key={i}><span className={`w${key.has(i) ? " k" : ""}`} style={{ "--i": i } as React.CSSProperties}>{w}</span>{i < words.length - 1 ? " " : ""}</span>
              ))}
            </p>
            <p className="note-line">Three small things on this page you can try right now.</p>
      </div>
      <LazyMotion features={domAnimation} strict>
      <div className="proofs">
        {[<Fast key="a" />, <Honest key="b" />, <Keys key="c" />].map((card, i) => (
          <m.article className="proof" key={i} initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }}
            transition={{ type: "spring", bounce: 0.15, duration: 0.8, delay: i * 0.06 }}>
            {card}
          </m.article>
        ))}
      </div>
      </LazyMotion>
    </div>
  );
}

/* 1 · How fast it loads: the four Lighthouse scores on mtap */
function Fast() {
  const box = useRef<HTMLDivElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      spring({ from: 0, to: 90, response: 1.1, eps: 0.2, onUpdate: setV });
    }, { threshold: 0.6 });
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);
  const C = 2 * Math.PI * 26;
  const done = v >= 89.9;
  return (
    <>
      <span className="q">how fast it loads</span>
      <h3>90+ in all four Lighthouse scores</h3>
      <div className="stage-box" ref={box}>
        <div className="rings">
          {["Performance", "Accessibility", "Best practices", "SEO"].map((l) => (
            <div className="ring" key={l}>
              <div className="rw">
                <svg viewBox="0 0 64 64" aria-hidden="true"><circle className="bgc" cx="32" cy="32" r="26" /><circle className="fg" cx="32" cy="32" r="26" strokeDasharray={C} strokeDashoffset={C * (1 - v / 100)} /></svg>
                <b>{done ? "90+" : Math.round(v)}</b>
              </div>
              <span>{l}</span>
            </div>
          ))}
        </div>
      </div>
      <p>The mtap NFC platform at Webcubator, after server rendering, compressed images, lazy loading and structured data.</p>
    </>
  );
}

/* 2 · State that never lies: "Saved" only appears when the server agrees */
function Honest() {
  const [online, setOnline] = useState(true);
  const [s, setS] = useState<"idle" | "saving" | "saved" | "queued">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const attempt = (net: boolean) => {
    setS("saving");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setS(net ? "saved" : "queued"), 750);
  };
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const toggle = () => {
    const next = !online;
    setOnline(next);
    if (next && s === "queued") attempt(true); // back online: retry what was waiting
  };
  const text = {
    idle: "Nothing saved yet.",
    saving: "Saving…",
    saved: "Saved. The server confirmed it.",
    queued: "No connection, so it isn't marked as saved. It's kept on this device and will retry when you're back online.",
  }[s];
  return (
    <>
      <span className="q">state that never lies</span>
      <h3>&ldquo;Saved&rdquo; only when the server says so</h3>
      <div className="stage-box">
        <div className="netrow">
          <button type="button" className="switch" role="switch" aria-checked={online} onClick={toggle}>
            <span className="tr" aria-hidden="true" />{online ? "Online" : "Offline"}
          </button>
          <button type="button" className="btn save" onClick={() => attempt(online)} disabled={s === "saving"}>Save workout</button>
        </div>
        <p className="status" data-s={s} role="status"><span className="dot" aria-hidden="true" />{text}</p>
      </div>
      <p>Turn the network off and press save. The screen never claims something worked when it didn&rsquo;t, and nothing you did is lost.</p>
    </>
  );
}

/* 3 · Works with a keyboard: a focus ring that walks the toolbar, until you take over */
function Keys() {
  const tools = ["Run tests", "Hint", "Submit"];
  const [fake, setFake] = useState(0);
  const [auto, setAuto] = useState(true);
  const [key, setKey] = useState<string | null>(null);
  const [said, setSaid] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const cur = useRef(0);
  useEffect(() => {
    if (!auto || prefersReducedMotion()) return;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(box.current!);
    let n = 0;
    const t = setInterval(() => {
      if (!visible) return;
      n++;
      if (n % 4 === 3) { setKey("Enter"); setSaid(`Enter → ${tools[cur.current]}`); }
      else { setKey("Tab"); cur.current = (cur.current + 1) % 3; setFake(cur.current); setSaid(""); }
      setTimeout(() => setKey(null), 260);
    }, 1100);
    return () => { clearInterval(t); io.disconnect(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auto]);
  const flash = (k: string) => { setKey(k); setTimeout(() => setKey(null), 220); };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Tab") flash(e.shiftKey ? "Shift" : "Tab");
    if (e.key === "Escape") { flash("Esc"); setSaid("Esc closes sheets and popovers on this page"); (e.target as HTMLElement).blur(); }
  };
  return (
    <>
      <span className="q">still work with a keyboard</span>
      <h3>Tab, Enter and Esc do what you expect</h3>
      <div className="stage-box" ref={box} onKeyDown={onKey}>
        <div className="keys" aria-hidden="true">
          {["Tab", "Shift", "Enter", "Esc"].map((k) => <span key={k} className={`key${key === k ? " on" : ""}`}>{k}</span>)}
        </div>
        <div className="tools" onFocus={() => setAuto(false)} onPointerEnter={() => setAuto(false)}>
          {tools.map((t, i) => (
            <button type="button" key={t} className={auto && fake === i ? "fake" : ""}
              onClick={() => { flash("Enter"); setSaid(`Enter → ${t}`); }}>{t}</button>
          ))}
        </div>
        <p className="said" aria-live="polite">{said || (auto ? "" : "Your turn: press Tab, Enter or Esc")}</p>
      </div>
      <p>Every control on this page works without a mouse, with a visible focus ring. LearnIT&rsquo;s practice workspace is built keyboard-first.</p>
    </>
  );
}
