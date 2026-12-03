"use client";
import { useId, useState, type ReactNode } from "react";

/** A titled block that opens and closes. The title stays visible; the content shows when open. */
export function Disclosure({ title, className, defaultOpen = false, children }: { title: string; className: string; defaultOpen?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className={`${className}${open ? "" : " shut"}`}>
      <h3 className="mono dh">
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
          {title}<span className="chev" aria-hidden="true" />
        </button>
      </h3>
      <div className="dbody" id={id} hidden={!open}>{children}</div>
    </div>
  );
}
