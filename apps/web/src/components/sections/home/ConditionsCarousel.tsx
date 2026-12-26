import CarouselButtons from "@/components/motion/CarouselButtons";
import Link from "next/link";

export default function ConditionsCarousel() {
  return (
    <section className="band" style={{background: "#fff6f2"}}>
      <div className="wrap">
        <div style={{display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "16px", flexWrap: "wrap"}}>
          <h2 className="ul" style={{fontSize: "36px", color: "#123d2b"}}>
            {"What are you looking for?"}
          </h2>
          <div style={{display: "flex", alignItems: "center", gap: "12px"}}>
            <Link href="/conditions" style={{fontWeight: "600", color: "#7f2a8a", fontSize: "15px", marginRight: "8px"}}>
              {"View all conditions"}
            </Link>
            <CarouselButtons />
          </div>
        </div>
        <div id="cond-track" style={{display: "flex", gap: "20px", overflowX: "auto", scrollSnapType: "x mandatory", scrollBehavior: "smooth", marginTop: "36px", padding: "4px 4px 16px", scrollbarWidth: "thin"}}>
          <Link href="/conditions" className="card" style={{flex: "0 0 228px", scrollSnapAlign: "start", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "12px", textDecoration: "none", padding: "24px", background: "#fdf8f5", minHeight: "190px"}}>
            <b style={{fontSize: "18px", fontWeight: "600", color: "#123d2b", lineHeight: "1.35"}}>
              {"Pancreatitis (acute and chronic)"}
            </b>
            <span style={{display: "flex", justifyContent: "space-between", alignItems: "flex-end"}}>
              <span style={{width: "34px", height: "34px", borderRadius: "50%", background: "#7f2a8a", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none"}}>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <img src="/images/condition-pancreatitis.png" alt="" style={{width: "108px", height: "auto"}} />
            </span>
          </Link>
          <Link href="/conditions" className="card" style={{flex: "0 0 228px", scrollSnapAlign: "start", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "12px", textDecoration: "none", padding: "24px", background: "#fdf8f5", minHeight: "190px"}}>
            <b style={{fontSize: "18px", fontWeight: "600", color: "#123d2b", lineHeight: "1.35"}}>
              {"Pancreatic Cancer"}
            </b>
            <span style={{display: "flex", justifyContent: "space-between", alignItems: "flex-end"}}>
              <span style={{width: "34px", height: "34px", borderRadius: "50%", background: "#7f2a8a", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none"}}>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <img src="/images/condition-cancer.png" alt="" style={{width: "108px", height: "auto"}} />
            </span>
          </Link>
          <Link href="/conditions" className="card" style={{flex: "0 0 228px", scrollSnapAlign: "start", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "12px", textDecoration: "none", padding: "24px", background: "#fdf8f5", minHeight: "190px"}}>
            <b style={{fontSize: "18px", fontWeight: "600", color: "#123d2b", lineHeight: "1.35"}}>
              {"Cysts & Tumours"}
            </b>
            <span style={{display: "flex", justifyContent: "space-between", alignItems: "flex-end"}}>
              <span style={{width: "34px", height: "34px", borderRadius: "50%", background: "#7f2a8a", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none"}}>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <img src="/images/condition-cysts.png" alt="" style={{width: "108px", height: "auto"}} />
            </span>
          </Link>
          <Link href="/conditions" className="card" style={{flex: "0 0 228px", scrollSnapAlign: "start", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "12px", textDecoration: "none", padding: "24px", background: "#fdf8f5", minHeight: "190px"}}>
            <b style={{fontSize: "18px", fontWeight: "600", color: "#123d2b", lineHeight: "1.35"}}>
              {"Pancreas Transplant"}
            </b>
            <span style={{display: "flex", justifyContent: "space-between", alignItems: "flex-end"}}>
              <span style={{width: "34px", height: "34px", borderRadius: "50%", background: "#7f2a8a", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none"}}>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <img src="/images/condition-transplant.png" alt="" style={{width: "108px", height: "auto"}} />
            </span>
          </Link>
          <Link href="/conditions" className="card" style={{flex: "0 0 228px", scrollSnapAlign: "start", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "12px", textDecoration: "none", padding: "24px", background: "#fdf8f5", minHeight: "190px"}}>
            <b style={{fontSize: "18px", fontWeight: "600", color: "#123d2b", lineHeight: "1.35"}}>
              {"Diabetes & the Pancreas"}
            </b>
            <span style={{display: "flex", justifyContent: "space-between", alignItems: "flex-end"}}>
              <span style={{width: "34px", height: "34px", borderRadius: "50%", background: "#7f2a8a", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none"}}>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <img src="/images/condition-diabetes.png" alt="" style={{width: "108px", height: "auto"}} />
            </span>
          </Link>
          <Link href="/conditions" className="card" style={{flex: "0 0 228px", scrollSnapAlign: "start", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "12px", textDecoration: "none", padding: "24px", background: "#fdf8f5", minHeight: "190px"}}>
            <b style={{fontSize: "18px", fontWeight: "600", color: "#123d2b", lineHeight: "1.35"}}>
              {"Neuroendocrine Tumours"}
            </b>
            <span style={{display: "flex", justifyContent: "space-between", alignItems: "flex-end"}}>
              <span style={{width: "34px", height: "34px", borderRadius: "50%", background: "#7f2a8a", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none"}}>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span style={{width: "108px", height: "86px", borderRadius: "12px", background: "transparent", color: "#7f2a8a", fontSize: "12px", display: "flex", alignItems: "center", justifyContent: "center"}}>
                <svg width="86" height="70" viewBox="0 0 86 70" aria-hidden="true">
                  <circle cx="30" cy="36" r="16" fill="#f28c1b" opacity=".85" />
                  <circle cx="52" cy="26" r="12" fill="#9b30c0" opacity=".8" />
                  <circle cx="55" cy="48" r="10" fill="#5e2075" opacity=".85" />
                  <circle cx="30" cy="36" r="5" fill="#fff" />
                  <circle cx="52" cy="26" r="4" fill="#fff" />
                  <circle cx="55" cy="48" r="3.5" fill="#fff" />
                </svg>
              </span>
            </span>
          </Link>
          <Link href="/conditions" className="card" style={{flex: "0 0 228px", scrollSnapAlign: "start", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "12px", textDecoration: "none", padding: "24px", background: "#fdf8f5", minHeight: "190px"}}>
            <b style={{fontSize: "18px", fontWeight: "600", color: "#123d2b", lineHeight: "1.35"}}>
              {"Pancreatic Pain"}
            </b>
            <span style={{display: "flex", justifyContent: "space-between", alignItems: "flex-end"}}>
              <span style={{width: "34px", height: "34px", borderRadius: "50%", background: "#7f2a8a", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none"}}>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span style={{width: "108px", height: "86px", borderRadius: "12px", background: "transparent", color: "#7f2a8a", fontSize: "12px", display: "flex", alignItems: "center", justifyContent: "center"}}>
                <svg width="86" height="70" viewBox="0 0 86 70" aria-hidden="true">
                  <path d="M14 40c4-14 22-20 36-16s22 2 24 10-8 16-22 16-22-2-30 0-12-2-8-10z" fill="#f28c1b" />
                  <path d="M46 10l-8 18h9l-6 18 16-24h-9l6-12z" fill="#5e2075" />
                </svg>
              </span>
            </span>
          </Link>
          <Link href="/conditions" className="card" style={{flex: "0 0 228px", scrollSnapAlign: "start", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "12px", textDecoration: "none", padding: "24px", background: "#fdf8f5", minHeight: "190px"}}>
            <b style={{fontSize: "18px", fontWeight: "600", color: "#123d2b", lineHeight: "1.35"}}>
              {"Pancreatic Pseudocysts"}
            </b>
            <span style={{display: "flex", justifyContent: "space-between", alignItems: "flex-end"}}>
              <span style={{width: "34px", height: "34px", borderRadius: "50%", background: "#7f2a8a", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none"}}>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span style={{width: "108px", height: "86px", borderRadius: "12px", background: "transparent", color: "#7f2a8a", fontSize: "12px", display: "flex", alignItems: "center", justifyContent: "center"}}>
                <svg width="86" height="70" viewBox="0 0 86 70" aria-hidden="true">
                  <path d="M10 42c4-14 22-20 36-16s22 2 24 10-8 16-22 16-22-2-30 0-12-2-8-10z" fill="#f28c1b" />
                  <circle cx="58" cy="24" r="15" fill="#f6ecf7" stroke="#9b30c0" strokeWidth="3" />
                  <circle cx="53" cy="19" r="4" fill="#fff" />
                </svg>
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
