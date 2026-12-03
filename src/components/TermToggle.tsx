"use client";
import { useState } from "react";

/** Below desktop width the terminal waits behind this icon, right of Resume, and opens in place. */
export function TermToggle() {
  const [open, setOpen] = useState(false);
  const toggle = () => {
    const next = !open;
    setOpen(next);
    document.getElementById("top")?.toggleAttribute("data-term", next);
  };
  return (
    <button type="button" className="btn termbtn" aria-expanded={open} aria-controls="term" aria-label={open ? "Hide the terminal" : "Open the terminal"} onClick={toggle}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4.5" width="18" height="15" rx="3" /><path d="M7.5 9.5l3 2.5-3 2.5M12.5 15h4" /></svg>
      <span className="tip" aria-hidden="true">{open ? "Hide terminal" : "Terminal"}</span>
    </button>
  );
}
