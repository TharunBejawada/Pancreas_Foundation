"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Fades blocks in as they scroll into view. Only blocks still below the fold are
 * hidden, so the page is complete without JavaScript and never flashes on load.
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = [...document.querySelectorAll<HTMLElement>("main section > .wrap > *, main .grid > *")].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );
    const timers: number[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          el.classList.add("reveal-in");
          // Drop the classes afterwards so hover transitions work again.
          timers.push(window.setTimeout(() => el.classList.remove("reveal", "reveal-in"), 800));
        }
      },
      { rootMargin: "0px 0px -40px 0px" },
    );
    for (const el of targets) {
      el.classList.add("reveal");
      observer.observe(el);
    }
    return () => {
      observer.disconnect();
      timers.forEach(window.clearTimeout);
      targets.forEach((el) => el.classList.remove("reveal", "reveal-in"));
    };
  }, [pathname]);

  return null;
}
