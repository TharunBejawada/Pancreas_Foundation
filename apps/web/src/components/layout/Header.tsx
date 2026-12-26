"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/#signs", label: "Understand the Pancreas" },
  { href: "/conditions", label: "Conditions" },
  { href: "/treatments", label: "Treatments" },
  { href: "/support#care", label: "Care & Help" },
  { href: "/#experts", label: "Our Experts" },
  { href: "/blog", label: "Blog" },
  { href: "/support", label: "Support & Community" },
  { href: "/volunteer", label: "Get Involved" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header>
      <div style={{background: "#123d2b", color: "#fff"}}>
        <div className="wrap" style={{display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "10px 16px", paddingTop: "18px", paddingBottom: "18px"}}>
          <a href="#" style={{display: "inline-flex", alignItems: "center", gap: "8px", border: "1.5px solid rgba(255,255,255,.8)", borderRadius: "999px", padding: "8px 16px", textDecoration: "none", fontSize: "14px"}}>
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M2 4l4 4 4-4" stroke="#fff" strokeWidth="1.8" fill="none" />
            </svg>
            {"English · తెలుగు · हिन्दी"}
          </a>
          <div style={{display: "flex", gap: "12px", flexWrap: "wrap"}}>
            <Link href="/support" style={{display: "inline-flex", alignItems: "center", gap: "8px", background: "#17523a", borderRadius: "999px", padding: "10px 20px", textDecoration: "none", fontSize: "16px", fontWeight: "500"}}>
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" fill="none" stroke="#fff" strokeWidth="1.8" />
                <path d="M9 8.5c0 3 2.5 6 6 6.5l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z" fill="#fff" />
              </svg>
              {"Helpline: 1800 090 2345"}
            </Link>
            <Link href="/second-opinion" style={{background: "#f28c1b", color: "#1f1300", borderRadius: "999px", padding: "10px 20px", textDecoration: "none", fontSize: "16px", fontWeight: "600"}}>
              {"Get a Second Opinion"}
            </Link>
            <Link href="/#doctors" style={{background: "#17523a", borderRadius: "999px", padding: "10px 20px", textDecoration: "none", fontSize: "16px", fontWeight: "500"}}>
              {"For Doctors / Training"}
            </Link>
          </div>
        </div>
      </div>
      <div style={{background: "#fff", borderBottom: "1px solid #eee"}}>
        <div className="wrap" style={{display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 28px", paddingTop: "16px", paddingBottom: "16px"}}>
          <Link href="/" style={{flex: "none"}}>
            <img src="/images/logo.jpg" alt="Pancreas Foundation India: Support, Educate, Care, Training" style={{width: "148px", height: "auto", display: "block"}} />
          </Link>
          <div style={{flex: "1 1 640px", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px"}}>
            <div style={{display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "flex-end"}}>
              <Link className="btn" href="/support" style={{background: "#7f2a8a", color: "#fff", minHeight: "40px"}}>
                {"Join the Support Group"}
              </Link>
              <Link className="btn" href="/volunteer" style={{border: "1.5px solid #7f2a8a", color: "#123d2b", minHeight: "40px"}}>
                {"Become a Volunteer"}
              </Link>
            </div>
            <nav aria-label="Main" style={{display: "flex", flexWrap: "wrap", gap: "6px 18px", justifyContent: "flex-end"}}>
              {NAV.map(({ href, label }) => {
                const active = href === pathname || pathname.startsWith(`${href}/`);
                return (
                  <Link key={label} href={href} aria-current={active ? "page" : undefined} style={{textDecoration: "none", fontSize: "14px", fontWeight: active ? "600" : "500", padding: "6px 0", color: active ? "#7f2a8a" : "#123d2b"}}>
                    {label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
