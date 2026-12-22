"use client";

const STACK = ["React", "Next.js", "TypeScript", "Playwright", "Socket.IO", "React Three Fiber", "Zustand"];

/** The main stack under the headline. A chip jumps to that note in Skills and opens where I used it. */
export function StackChips() {
  const open = (name: string) => {
    const btn = [...document.querySelectorAll<HTMLButtonElement>("#skills .note button")].find((b) => b.textContent === name);
    if (!btn) return;
    btn.scrollIntoView({ block: "center" });
    btn.focus({ preventScroll: true });
    if (btn.getAttribute("aria-expanded") !== "true") btn.click();
  };
  return (
    <div className="stack">
      <span className="stack-t" id="stack-t">I work with</span>
      <ul aria-labelledby="stack-t">{STACK.map((s) => <li key={s}><button type="button" onClick={(e) => { e.stopPropagation(); open(s); }}>{s}</button></li>)}</ul>
    </div>
  );
}
