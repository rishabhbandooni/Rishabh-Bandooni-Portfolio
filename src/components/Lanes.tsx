"use client";
import { useEffect, useRef } from "react";

/** Brief → agent → gates, three lanes at once, and I'm the last stop. Dots travel once when it comes into view. */
export function Lanes() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className="lanes" ref={ref} aria-label="Three agents work in parallel; each has a brief and passes through gates; I review last.">
      <span className="node">Brief</span><div className="lane"><i /><b>research agent</b></div><span className="node">Gates</span>
      <span className="node">Brief</span><div className="lane"><i style={{ animationDelay: ".15s" }} /><b>writer agent</b></div><span className="node">Gates</span>
      <span className="node">Brief</span><div className="lane"><i style={{ animationDelay: ".3s" }} /><b>review agent</b></div><span className="node me">Me</span>
    </div>
  );
}
