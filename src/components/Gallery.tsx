"use client";
import Image from "next/image";
import type { CSSProperties } from "react";
import type { Project } from "@/data/site";

/**
 * App Store style: the screenshots run in one row you swipe on a phone, or scroll on a laptop.
 * No arrows, dots, captions or scrollbar: the images are the content.
 */
export function Gallery({ p }: { p: Project }) {
  const n = p.imgs.length;
  return (
    <div className="gal" role="region" aria-roledescription="carousel" aria-label={`${p.name} screenshots`}>
      <div className="gal-track" tabIndex={0}>
        {p.imgs.map((s, k) => {
          const phone = s.h > s.w;
          return (
            <div key={s.src} className={`gal-slide ${phone ? "is-phone" : "is-laptop"}`}
              role="group" aria-roledescription="slide" aria-label={`${k + 1} of ${n}`}
              style={{ "--ar": s.w / s.h } as CSSProperties}>
              <div className="gal-frame">
                <Image src={s.src} width={s.w} height={s.h} alt={s.alt}
                  sizes={phone ? "260px" : "(max-width: 860px) 84vw, 860px"} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
