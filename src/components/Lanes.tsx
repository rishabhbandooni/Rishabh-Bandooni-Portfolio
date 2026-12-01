"use client";
import { useEffect, useRef } from "react";

/** Brief → agent → gates, three lanes at once, and I'm the last stop. Dots travel each time the diagram comes into view. */
export function Lanes() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    // Replays on every visit, from above or below; leaving resets it so the next visit starts fresh
    const io = new IntersectionObserver(([e]) => { el.classList.toggle("in", e.isIntersecting); }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className="lanes" ref={ref} aria-label="Three agents work in parallel; each has a brief and passes through gates; I review last.">
      <span className="node">Brief</span><div className="lane"><i /><b>research agent</b></div><span className="node">Gates</span>
      <span className="node">Brief</span><div className="lane"><i style={{ animationDelay: ".4s" }} /><b>writer agent</b></div><span className="node">Gates</span>
      <span className="node">Brief</span><div className="lane"><i style={{ animationDelay: ".8s" }} /><b>review agent</b></div><span className="node me">Me</span>
    </div>
  );
}
