"use client";

import { useRef, type ReactNode } from "react";

const PATHS = ["M10 3L5 8l5 5", "M6 3l5 5-5 5"];

/** A scroll-snapping row with previous and next buttons under or above it. */
export default function Slider({ children, label, header, className = "slider" }: { children: ReactNode; label: string; header?: ReactNode; className?: string }) {
  const track = useRef<HTMLDivElement>(null);
  function move(direction: 1 | -1) {
    const element = track.current;
    if (!element) return;
    const card = element.firstElementChild?.getBoundingClientRect().width ?? element.clientWidth;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    element.scrollBy({ left: direction * (card + 22), behavior });
  }

  return (
    <>
      <div className="slider-head">
        <div>{header}</div>
        <div className="slider-buttons">
          {PATHS.map((path, index) => (
            <button key={path} type="button" aria-label={`${index ? "Next" : "Previous"} ${label}`} onClick={() => move(index ? 1 : -1)}>
              <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true"><path d={path} stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          ))}
        </div>
      </div>
      <div ref={track} className={className}>{children}</div>
    </>
  );
}
