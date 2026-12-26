"use client";

const STEP = 248; // card width plus gap

const buttonStyle = {
  width: "44px", height: "44px", borderRadius: "50%", border: "1.5px solid #7f2a8a", background: "#fff",
  cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center",
} as const;

function scroll(direction: 1 | -1) {
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  document.getElementById("cond-track")?.scrollBy({ left: direction * STEP, behavior });
}

export default function CarouselButtons() {
  return (
    <>
      {([[-1, "Previous conditions", "M10 3L5 8l5 5"], [1, "Next conditions", "M6 3l5 5-5 5"]] as const).map(([direction, label, path]) => (
        <button key={label} type="button" aria-label={label} onClick={() => scroll(direction)} style={buttonStyle}>
          <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
            <path d={path} stroke="#7f2a8a" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      ))}
    </>
  );
}
