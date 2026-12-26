"use client";

import { useState } from "react";

export default function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const open = (base: string) => window.open(base, "_blank", "noopener,noreferrer");

  return (
    <div className="share">
      <button type="button" aria-label="Share on WhatsApp" title="Share on WhatsApp" onClick={() => open(`https://wa.me/?text=${encodeURIComponent(`${title} ${window.location.href}`)}`)}>
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M4 20l1.300-4A8 8 0 1 1 8 18.700z M9 9c0 3 3 6 6 6" /></svg>
      </button>
      <button type="button" aria-label="Share on Facebook" title="Share on Facebook" onClick={() => open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`)}>
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M14 8h3V4h-3c-2.500 0-4 1.700-4 4v2H7v4h3v7h4v-7h3l.500-4H14V8.500c0-.3.200-.5.500-.5z" /></svg>
      </button>
      <button type="button" aria-label="Copy link" title={copied ? "Link copied" : "Copy link"} onClick={() => navigator.clipboard.writeText(window.location.href).then(() => setCopied(true))}>
        {copied ? "✓" : <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1 M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1" /></svg>}
      </button>
      <button type="button" aria-label="Print" title="Print" onClick={() => window.print()}>
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M7 9V4h10v5 M7 17H4v-7h16v7h-3 M7 14h10v6H7z" /></svg>
      </button>
      <span role="status" className="sr-only">{copied ? "Link copied" : ""}</span>
    </div>
  );
}
