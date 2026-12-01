// The colours of each section ("world"). The page blends between them as you scroll.
export type Palette = { bg: string; ink: string; card: string; acc: string };
type World = { light: Palette; dark?: Palette };

const P = (bg: string, ink: string, card: string, acc: string): Palette => ({ bg, ink, card, acc });

// Neighbouring worlds stay in the same lightness family: soft pastels in light mode, deep tinted
// tones in dark mode, so scrolling feels like one page changing colour, not jumping between pages.
export const WORLDS: Record<string, World> = {
  home: { light: P("#f5f6f3", "#1d2118", "#ffffff", "#4c5b1d"), dark: P("#10120e", "#eceee4", "#181b15", "#cfe27a") },
  care: { light: P("#eef0fa", "#1b1d3a", "#ffffff", "#4c44d6"), dark: P("#1c1f35", "#eceeff", "#262a47", "#c6f36b") },
  petufit: { light: P("#e2efdf", "#122015", "#f5faf3", "#2f6b3a"), dark: P("#0f1c13", "#e4f1e2", "#17271b", "#9fdcaa") },
  learnit: { light: P("#e3eafa", "#111a33", "#f6f8fe", "#2c56c8"), dark: P("#10182b", "#e3e9fb", "#18223a", "#9db7ff") },
  saanjali: { light: P("#ebe6f5", "#1d1830", "#faf8fd", "#7a4fc0"), dark: P("#141022", "#f2eefb", "#1e1830", "#f2cf6b") },
  skills: { light: P("#f6f1e8", "#1b1712", "#fffdf9", "#8a5a12"), dark: P("#211c15", "#f1ebe1", "#2b251c", "#e8b964") },
  ai: { light: P("#e8f0ea", "#13201a", "#f8fbf9", "#2f6b4f"), dark: P("#101d17", "#e3efe7", "#17271f", "#8fd3ad") },
  exp: { light: P("#eef0f4", "#15171c", "#ffffff", "#3b4a8c"), dark: P("#131620", "#e8eaf0", "#1b1f2b", "#a9b7ff") },
  contact: { light: P("#f5e6dd", "#2a140c", "#fff7f2", "#a2431f"), dark: P("#22161a", "#f6e6dc", "#2d1f22", "#f2a27f") },
};

/** A world's colours for the current scheme. Worlds without a dark palette stay light in dark mode. */
export const palette = (name: string, dark: boolean): Palette => {
  const w = WORLDS[name] ?? WORLDS.home;
  return dark && w.dark ? w.dark : w.light;
};

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mixHex = (a: string, b: string, t: number) => {
  const x = rgb(a), y = rgb(b);
  return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(",")})`;
};
export const mixPalette = (a: Palette, b: Palette, t: number): Record<keyof Palette, string> => ({
  bg: mixHex(a.bg, b.bg, t), ink: mixHex(a.ink, b.ink, t), card: mixHex(a.card, b.card, t), acc: mixHex(a.acc, b.acc, t),
});

/** Write a palette onto an element as CSS variables. */
export const paint = (el: HTMLElement, p: Record<keyof Palette, string>) => {
  el.style.setProperty("--bg", p.bg);
  el.style.setProperty("--ink", p.ink);
  el.style.setProperty("--card", p.card);
  el.style.setProperty("--acc", p.acc);
};
