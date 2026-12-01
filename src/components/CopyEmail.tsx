"use client";
import { useState } from "react";

/** A small copy icon next to the email. If the clipboard isn't available, it opens the mail app instead. */
export function CopyEmail({ email }: { email: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setDone(true);
      setTimeout(() => setDone(false), 1600);
    } catch {
      location.href = `mailto:${email}`;
    }
  };
  return (
    <button type="button" className={`iconbtn${done ? " done" : ""}`} onClick={copy} aria-label={done ? "Email copied" : "Copy email address"}>
      {done ? (
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
      ) : (
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.5" /><path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15" /></svg>
      )}
      <span className="tip" aria-hidden="true">{done ? "Copied" : "Copy"}</span>
    </button>
  );
}
