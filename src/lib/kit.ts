// Small motion helpers: Apple-style springs (response + damping), momentum projection and rubber-banding.

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type SpringOpts = {
  from: number;
  to: number;
  velocity?: number;
  /** Seconds to (mostly) reach the target. Not a duration. */
  response?: number;
  /** 1 = no overshoot, below 1 = bouncier. */
  damping?: number;
  eps?: number;
  onUpdate: (v: number) => void;
  onDone?: () => void;
};

/** A spring that starts from the current value and velocity, so it can be interrupted and re-targeted at any time. */
export function spring({ from, to, velocity = 0, response = 0.4, damping = 1, eps = 0.001, onUpdate, onDone }: SpringOpts) {
  const k = (2 * Math.PI / response) ** 2;
  const c = (4 * Math.PI * damping) / response;
  let x = from, v = velocity, last = performance.now(), raf = 0, stopped = false;
  const step = (now: number) => {
    if (stopped) return;
    let dt = Math.min(0.064, (now - last) / 1000);
    last = now;
    while (dt > 0) { // fixed sub-steps keep stiff springs stable
      const h = Math.min(dt, 1 / 240);
      v += (-k * (x - to) - c * v) * h;
      x += v * h;
      dt -= h;
    }
    if (Math.abs(x - to) < eps && Math.abs(v) < eps * 10) {
      onUpdate(to);
      onDone?.();
      return;
    }
    onUpdate(x);
    raf = requestAnimationFrame(step);
  };
  if (prefersReducedMotion()) { onUpdate(to); onDone?.(); return { stop() {} }; }
  raf = requestAnimationFrame(step);
  return { stop() { stopped = true; cancelAnimationFrame(raf); } };
}
export type SpringHandle = ReturnType<typeof spring>;

/** Where a flick would come to rest (Apple's projection, px/s in, px out). */
export const project = (velocity: number, rate = 0.998) => ((velocity / 1000) * rate) / (1 - rate);

/** Resistance past an edge: the further you pull, the less it follows. */
export const rubber = (overshoot: number, dim: number, c = 0.55) =>
  (overshoot * dim * c) / (dim + c * Math.abs(overshoot));

/** Remembers the last few pointer samples so a release can hand its velocity to a spring. */
export function tracker() {
  let pts: { y: number; t: number }[] = [];
  return {
    reset() { pts = []; },
    add(y: number) { const t = performance.now(); pts.push({ y, t }); pts = pts.filter((p) => t - p.t < 100); },
    velocity() {
      if (pts.length < 2) return 0;
      const a = pts[0], b = pts[pts.length - 1], dt = (b.t - a.t) / 1000;
      return dt > 0 ? (b.y - a.y) / dt : 0;
    },
  };
}
