"use client";
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/kit";

const TIP = 190; // fingertip, in drawing units along the arm
const PORTAL = { x: 250, y: 214, tilt: 5 }; // where the arm leaves the screen, and its angle
const APPS = ["PetuFit", "LearnIT", "Saanjali's Universe"];

/** Page position without transforms, so entrance animations don't skew the measurement */
const pageTop = (el: HTMLElement | null) => { let y = 0; for (let e = el; e; e = e.offsetParent as HTMLElement | null) y += e.offsetTop; return y; };

const HAND = (
  <>
    <g className="hand">
      <g className="ln">
        <path d="M-34 44Q-66 56 -68 88Q-69 106 -56 107Q-46 107 -44 92L-30 74Z" />
        <rect x="-42" y="18" width="88" height="82" rx="28" /><rect x="-38" y="62" width="34" height="128" rx="17" />
      </g>
      <path d="M-36 48Q-52 58 -56 78L-32 74Z" /><rect x="-36" y="64" width="30" height="60" />
      <rect x="-7" y="76" width="24" height="52" rx="12" className="ln" /><rect x="13" y="72" width="22" height="48" rx="11" className="ln" /><rect x="31" y="64" width="19" height="42" rx="9.5" className="ln" />
      <path d="M-32 126q11 6 22 0" fill="none" className="ln thin" /><rect x="-30" y="166" width="18" height="18" rx="8" className="nail" />
    </g>
    <rect x="-44" y="-2" width="88" height="30" rx="11" className="cuff ln" />
  </>
);

/** Open hand for the hello: fingers as x, length and tilt, then the thumb */
const FINGERS = [[-31, 50, -13], [-7, 68, -4], [17, 72, 4], [41, 60, 13]];
const OPEN = (
  <>
    {FINGERS.map(([x, len, tilt]) => <rect key={x} x="-11" y={-len} width="22" height={len + 34} rx="11" transform={`translate(${x} -88) rotate(${tilt})`} />)}
    <rect x="-12" y="-66" width="24" height="90" rx="12" transform="translate(36 -34) rotate(56)" />
    <rect x="-42" y="-104" width="94" height="104" rx="30" />
  </>
);

/** One leg of a movement: go to `to` in `ms` */
type Leg = { to: number; ms: number; ease: (t: number) => number };
const inOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
const out = (t: number) => 1 - (1 - t) ** 3;

/**
 * The hero drawing: on landing an open hand comes out, waves and goes back in (CSS). Then an arm reaches out of a computer and, as you scroll, stretches down the page
 * until its finger taps the first project. Hover the computer on a wide screen and the hand dives below
 * the page and comes back up to nudge Resume. Click or tap it to show the next app.
 */
export function Reach() {
  const box = useRef<HTMLDivElement>(null);
  const reach = useRef<SVGGElement>(null);
  const trip = useRef<SVGGElement>(null);
  const hello = useRef<SVGGElement>(null);
  const hover = useRef<(on: boolean) => void>(() => {});
  const [app, setApp] = useState(1); // LearnIT first
  const [visit, setVisit] = useState(0); // a new number plays the hello again

  const bounce = () => {
    const el = box.current!;
    if (el.hasAttribute("data-bounce")) return;
    el.setAttribute("data-bounce", "");
    setTimeout(() => el.removeAttribute("data-bounce"), 900);
  };

  // Wave again when the first one went unseen: the page loaded in the background, or came back from the browser's Back cache
  useEffect(() => {
    const again = () => setVisit((v) => v + 1);
    const onShow = (e: PageTransitionEvent) => { if (e.persisted) again(); };
    if (document.hidden) document.addEventListener("visibilitychange", again, { once: true });
    addEventListener("pageshow", onShow);
    return () => { document.removeEventListener("visibilitychange", again); removeEventListener("pageshow", onShow); };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = box.current!, card = document.querySelector<HTMLElement>("#work .stage"), head = document.querySelector<HTMLElement>("#work .head");
    const resume = document.querySelector<HTMLElement>(".hero .cv")!;
    const [lines, handAt] = [[...trip.current!.querySelectorAll<SVGPathElement>(":scope > path")], trip.current!.querySelector(".tip-hand")!];
    let raf = 0, dist = 0, end = 1, landed = false;
    const frame = () => {
      raf = 0;
      if (!reach.current) return; // leaving for a case study: the drawing is already gone
      const p = Math.min(1, Math.max(0, scrollY / end));
      reach.current!.style.transform = `translateY(${p * dist}px)`;
      if (p === 1 && !landed && wide()) {
        bounce();
        card?.dispatchEvent(new Event("reach-tap"));
        card?.animate({ translate: ["0 0", "0 7px", "0 -2px", "0 0"] }, { duration: 520, delay: 160, easing: "ease-out" });
      }
      landed = p === 1;
    };
    const wide = () => innerWidth >= 900;
    const measure = () => {
      const scale = el.clientWidth / 560;
      // Wide screens reach the first project; on phones the text fills the width, so stop above it
      const target = pageTop(wide() ? card : head) - (wide() ? -6 : 18);
      const rest = pageTop(el) + (PORTAL.y + TIP) * scale;
      dist = Math.max(0, (target - rest) / scale / Math.cos((PORTAL.tilt * Math.PI) / 180));
      end = Math.max(160, target - innerHeight * 0.62);
      frame();
    };

    // The hover trip: the arm is a line drawn up to `at`, with the hand on its end
    const STEP = 12;
    let route: DOMPoint[] = [], at = 0, legs: Leg[] = [], tripRaf = 0;
    const plan = () => {
      const r = el.getBoundingClientRect(), b = resume.getBoundingClientRect(), k = r.width / 560;
      const lean = Math.tan((PORTAL.tilt * Math.PI) / 180);
      const tip = { x: (b.left + b.width * 0.55 - r.left) / k, y: (b.bottom + 8 - r.top) / k };
      const wrist = { x: tip.x + TIP * 0.24, y: tip.y + TIP * 0.97 };
      const deep = Math.max((innerHeight - r.top) / k, wrist.y) + 150; // the U-turn happens below the screen
      const down = PORTAL.x - lean * (deep - PORTAL.y), up = wrist.x + 0.25 * (deep - wrist.y);
      const line = document.createElementNS("http://www.w3.org/2000/svg", "path");
      line.setAttribute("d", `M${PORTAL.x} ${PORTAL.y}L${down} ${deep}C${down - lean * 260} ${deep + 260} ${up + 65} ${deep + 260} ${up} ${deep}L${wrist.x} ${wrist.y}`);
      const n = Math.floor(line.getTotalLength() / STEP);
      route = Array.from({ length: n + 1 }, (_, i) => line.getPointAtLength(i * STEP));
    };
    const draw = () => {
      const i = Math.min(route.length - 2, Math.max(0, Math.floor(at / STEP))), a = route[i], b = route[i + 1], f = at / STEP - i;
      const x = a.x + (b.x - a.x) * f, y = a.y + (b.y - a.y) * f;
      const d = `M${PORTAL.x + 5} ${PORTAL.y - 60}L${route.slice(0, i + 1).map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("L")}L${x.toFixed(1)} ${y.toFixed(1)}`;
      for (const l of lines) l.setAttribute("d", at > 0 ? d : `M${PORTAL.x + 5} ${PORTAL.y - 60}L${x} ${y}`);
      lines[2].style.strokeDashoffset = String(-((at + 60) % 44));
      handAt.setAttribute("transform", `translate(${x} ${y}) rotate(${(Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI - 90})`);
    };
    const go = (next: Leg[], done?: () => void) => {
      cancelAnimationFrame(tripRaf);
      legs = next;
      let from = at, start = performance.now();
      const tick = (now: number) => {
        const leg = legs[0], t = Math.min(1, Math.max(0, (now - start) / leg.ms));
        at = from + (leg.to - from) * leg.ease(t);
        draw();
        if (t === 1) { legs = legs.slice(1); from = at; start = now; }
        if (legs.length) tripRaf = requestAnimationFrame(tick); else done?.();
      };
      tripRaf = requestAnimationFrame(tick);
    };
    const away = () => el.hasAttribute("data-trip");
    const home = () => {
      if (!away()) return;
      go([{ to: -9, ms: 720, ease: out }, { to: 0, ms: 160, ease: inOut }], () => {
        el.removeAttribute("data-trip");
        // The page may have been scrolled meanwhile: ease the scroll arm to where it should be
        reach.current!.animate({ transform: ["translateY(0)", reach.current!.style.transform || "translateY(0)"] }, { duration: 300, easing: "ease-out" });
      });
    };
    hover.current = (on) => {
      if (!on) return home();
      if (hello.current!.getAnimations().some((a) => a.playState === "running")) return; // still waving
      if (!wide() || scrollY > 40) return bounce();
      if (!away()) { plan(); at = 0; }
      el.setAttribute("data-trip", "");
      const end = (route.length - 1) * STEP;
      go([...(at === 0 ? [{ to: -24, ms: 240, ease: inOut }] : []), { to: end, ms: 850, ease: inOut }], () =>
        resume.animate({ translate: ["0 0", "0 -8px", "0 2px", "0 0"] }, { duration: 460, easing: "ease-out" }));
      setTimeout(() => { if (away()) bounce(); }, 240);
    };

    const onScroll = () => { if (away() && scrollY > 40 && legs[0]?.to !== -9 && legs[0]?.to !== 0) home(); if (!raf) raf = requestAnimationFrame(frame); };
    const ro = new ResizeObserver(measure); // also fires when fonts settle
    ro.observe(document.body);
    ro.observe(el);
    addEventListener("scroll", onScroll, { passive: true });
    return () => { ro.disconnect(); removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); cancelAnimationFrame(tripRaf); };
  }, []);

  return (
    <div className="reach" ref={box}>
      <svg viewBox="0 0 560 500" aria-hidden="true">
        <defs>
          <pattern id="knit" width="80" height="44" patternUnits="userSpaceOnUse"><rect width="80" height="44" className="k1" /><rect width="80" height="20" className="k2" /></pattern>
          <clipPath id="outside"><rect x="-300" y="0" width="600" height="6000" /><ellipse rx="58" ry="15" /></clipPath>
          <clipPath id="front"><rect x="-80" y="0" width="6000" height="6000" /><rect x="-6000" y="-3000" width="5920" height="9000" /><ellipse rx="58" ry="15" /></clipPath>
          <clipPath id="above"><rect x="-400" y="-1000" width="800" height="1000" /><ellipse rx="58" ry="15" /></clipPath>
          <clipPath id="glass"><rect x="112" y="72" width="276" height="196" rx="20" /></clipPath>
        </defs>
        <ellipse cx="270" cy="470" rx="236" ry="16" className="shade" />
        <g className="pc">
          <path d="M412 34 472 62Q486 68 486 84V316Q486 330 474 336L418 360Z" className="side ln" />
          <path d="M440 120v120M456 126v110M472 132v100" className="ln thin" />
          <path d="M150 352h214l22 34H128Z" className="side ln" />
          <path d="M102 26H398Q428 26 430 56L434 322Q434 354 404 354H96Q66 354 66 322L70 56Q72 26 102 26Z" className="body ln" />
          <rect x="96" y="56" width="308" height="228" rx="30" className="bezel ln" />
          <g clipPath="url(#glass)">
            {app === 0 && <g><path d="M112 72h276v196H112z" fill="#0b0b0d" /><text x="134" y="112" className="t">Go lighter today</text>
              <rect x="134" y="126" width="232" height="34" rx="10" fill="#3a2d17" /><circle cx="152" cy="143" r="7" fill="none" stroke="#f5a524" strokeWidth="4" /><rect x="170" y="139" width="120" height="8" rx="4" fill="#f5a524" />
              {[0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} cx={146 + i * 34} cy="184" r="9" fill={i < 3 ? "#3b82f6" : "#2c2c2e"} />)}
              <rect x="134" y="208" width="232" height="30" rx="10" fill="#3b82f6" /></g>}
            {app === 1 && <g><path d="M112 72h276v196H112z" fill="#16141f" /><text x="134" y="112" className="t">Run tests</text>
              <rect x="134" y="126" width="232" height="66" rx="10" fill="#26243a" /><rect x="148" y="140" width="54" height="7" rx="3" fill="#c792ea" /><rect x="210" y="140" width="80" height="7" rx="3" fill="#82aaff" /><rect x="164" y="156" width="112" height="7" rx="3" fill="#ffcb6b" /><rect x="148" y="172" width="18" height="7" rx="3" fill="#9a96b8" />
              <rect x="134" y="206" width="232" height="32" rx="10" fill="#17402b" /><path d="M150 222l6 6 11-12" fill="none" stroke="#7ee2a8" strokeWidth="4" strokeLinecap="round" /><rect x="180" y="218" width="96" height="8" rx="4" fill="#7ee2a8" /></g>}
            {app === 2 && <g><path d="M112 72h276v196H112z" fill="#07060d" /><ellipse cx="250" cy="150" rx="112" ry="46" fill="none" stroke="#4a4470" strokeWidth="2" /><ellipse cx="250" cy="150" rx="68" ry="27" fill="none" stroke="#4a4470" strokeWidth="2" />
              <circle cx="250" cy="150" r="20" fill="#f5a524" /><circle cx="154" cy="126" r="9" fill="#82aaff" /><circle cx="308" cy="163" r="6" fill="#e9e8e2" /><circle cx="346" cy="174" r="12" fill="#ff8a65" />
              {[[136, 92], [180, 86], [330, 94], [368, 118], [130, 200], [366, 226], [160, 236]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2" fill="#fff" />)}</g>}
          </g>
          <rect x="112" y="72" width="276" height="196" rx="20" fill="none" className="ln" />
          <path d="M104 318h76" className="ln slot" /><text x="312" y="325" className="mark-rb">RB-96</text><circle cx="392" cy="318" r="7" className="led" />
          <path d="M92 398H404Q414 398 418 407L444 452Q450 466 434 466H62Q46 466 52 452L78 407Q82 398 92 398Z" className="body ln" />
          {[0, 1, 2].map((r) => Array.from({ length: 10 }, (_, i) => <rect key={`${r}${i}`} x={98 - r * 7 + i * (31 + r * 1.4)} y={408 + r * 17} width={25 + r} height="12" rx="4" className="key" />))}
        </g>
        <g transform={`translate(${PORTAL.x} ${PORTAL.y}) rotate(${PORTAL.tilt})`}>
          <ellipse rx="66" ry="19" className="portal" />
          <g clipPath="url(#outside)">
            <g ref={reach}>
              <g className="arm-in" ref={hello} key={visit}><g className="arm">
                <rect x="-36" y="-6004" width="72" height="6014" fill="url(#knit)" className="ln" />
                {HAND}
              </g></g>
            </g>
          </g>
        </g>
        <g transform={`translate(${PORTAL.x} ${PORTAL.y}) rotate(${PORTAL.tilt})`} clipPath="url(#above)">
          <g className="wave" key={visit}><g className="wave-arm">
            <rect x="-36" y="-96" width="72" height="500" fill="url(#knit)" className="ln" />
            <g transform="translate(0 -96)"><g className="wave-hand">
              <g className="wave-edge">{OPEN}</g><g className="hand">{OPEN}</g>
              <path d="M-24 -62Q4 -46 32 -66M-16 -38Q6 -26 26 -40" fill="none" className="ln thin" />
              <rect x="-44" y="-20" width="88" height="30" rx="11" className="cuff ln" />
            </g></g>
          </g></g>
        </g>
        <g transform={`translate(${PORTAL.x} ${PORTAL.y}) rotate(${PORTAL.tilt})`}>
          <g clipPath="url(#front)">
            <g ref={trip} className="trip" transform={`rotate(${-PORTAL.tilt}) translate(${-PORTAL.x} ${-PORTAL.y})`}>
              <path className="t-edge" /><path className="t-k1" /><path className="t-k2" /><g className="tip-hand">{HAND}</g>
            </g>
          </g>
        </g>
      </svg>
      <button type="button" className="poke" aria-label={`The screen shows ${APPS[app]}. Show the next app`} onPointerEnter={(e) => { if (e.pointerType === "mouse") hover.current(true); }}
        onPointerLeave={(e) => { if (e.pointerType === "mouse") hover.current(false); }}
        onClick={() => { bounce(); setApp((a) => (a + 1) % APPS.length); }} />
    </div>
  );
}
