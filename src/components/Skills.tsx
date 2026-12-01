"use client";
import { useEffect, useRef, useState } from "react";
import type { SkillGroup } from "@/data/site";
import { spring, type SpringHandle } from "@/lib/kit";

const TONES = ["--sage", "--sky", "--butter", "--blush", "--mint", "--stone", "--sky", "--sage"];
const TILT = [-1.4, 1.1, -0.6, 1.5, -1, 0.7, -1.2, 0.9];

/** Skills as sticky notes. Tap one and a card grows out of it, showing where I used it. */
export function Skills({ skills, uses }: { skills: SkillGroup[]; uses: Record<string, [string, string][]> }) {
  const box = useRef<HTMLDivElement>(null);
  const pop = useRef<HTMLDivElement>(null);
  const anim = useRef<SpringHandle | null>(null);
  const [cur, setCur] = useState<{ skill: string; btn: HTMLButtonElement } | null>(null);

  // Place the card under the tapped skill and spring it in, growing from that skill
  useEffect(() => {
    const el = pop.current!, b = box.current!;
    anim.current?.stop();
    if (!cur) {
      const from = +el.style.opacity || 0;
      anim.current = spring({ from, to: 0, response: 0.22, eps: 0.002, onUpdate: (v) => { el.style.opacity = String(v); el.style.transform = `scale(${0.92 + 0.08 * v})`; } });
      return;
    }
    const sr = b.getBoundingClientRect(), br = cur.btn.getBoundingClientRect(), w = el.offsetWidth;
    const left = Math.min(Math.max(0, br.left - sr.left), b.clientWidth - w);
    el.style.left = `${left}px`;
    el.style.top = `${br.bottom - sr.top + 10}px`;
    el.style.transformOrigin = `${br.left - sr.left - left + br.width / 2}px -10px`;
    anim.current = spring({ from: 0, to: 1, response: 0.32, eps: 0.002, onUpdate: (v) => { el.style.opacity = String(Math.min(1, v * 1.4)); el.style.transform = `scale(${0.85 + 0.15 * v})`; } });
  }, [cur]);

  useEffect(() => {
    if (!cur) return;
    const outside = (e: MouseEvent) => { const t = e.target as HTMLElement; if (!pop.current!.contains(t) && !t.closest(".note button")) setCur(null); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { cur.btn.focus(); setCur(null); } };
    document.addEventListener("click", outside);
    addEventListener("keydown", esc);
    return () => { document.removeEventListener("click", outside); removeEventListener("keydown", esc); };
  }, [cur]);

  const list = cur ? uses[cur.skill] ?? [] : [];
  return (
    <div className="skills-box" ref={box}>
      <div className="notes">
        {skills.map((g, i) => (
          <div key={g.t} className="note reveal" style={{ "--r": `${TILT[i % 8]}deg`, background: `var(${TONES[i % 8]})` } as React.CSSProperties}>
            <b>{g.t}</b>
            <ul>
              {g.d.map((d) => (
                <li key={d}>
                  <button type="button" aria-expanded={cur?.skill === d} aria-controls="used"
                    onClick={(e) => { const btn = e.currentTarget; setCur((c) => (c?.skill === d ? null : { skill: d, btn })); }}>{d}</button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className={`used${cur ? " on" : ""}`} id="used" ref={pop} role="region" aria-live="polite" aria-label={cur ? `Where I used ${cur.skill}` : undefined}>
        {cur && (
          <>
            <h4><span>Where I used {cur.skill}</span><span className="mono" style={{ color: "var(--mute)" }}>{list.length}</span></h4>
            <ul>{list.length ? list.map(([w, d]) => <li key={w + d}><span>{w}</span>{d}</li>) : <li>An everyday tool across my work.</li>}</ul>
          </>
        )}
      </div>
    </div>
  );
}
