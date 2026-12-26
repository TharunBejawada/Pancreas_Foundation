"use client";

import { useEffect, useState } from "react";

/** Sticky "on this page" bar that follows the reader down the page. */
export default function SectionNav({ links }: { links: { id: string; label: string }[] }) {
  const [active, setActive] = useState(links[0]?.id);

  useEffect(() => {
    const update = () => {
      let current = links[0]?.id;
      for (const { id } of links) if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 140) current = id;
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [links]);

  // Keep the current chip visible when the bar itself scrolls sideways.
  useEffect(() => {
    const chip = document.querySelector<HTMLElement>(`.section-nav a[href="#${active}"]`);
    const bar = chip?.parentElement;
    if (chip && bar) bar.scrollTo({ left: chip.offsetLeft - bar.clientWidth / 2 + chip.offsetWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <nav className="section-nav" aria-label="On this page">
      <div className="wrap">
        {links.map(({ id, label }) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>{label}</a>
        ))}
      </div>
    </nav>
  );
}
