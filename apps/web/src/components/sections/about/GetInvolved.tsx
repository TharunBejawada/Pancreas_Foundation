import Link from "next/link";

export default function GetInvolved() {
  return (
    <section className="band" style={{color: "#fff"}}>
      <div className="wrap">
        <h2 className="ul" style={{color: "#123d2b", fontSize: "40px", marginBottom: "24px"}}>
          {"Be part of the foundation"}
        </h2>
        <div className="grid" style={{gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: "20px"}}>
          <Link href="/support" style={{textDecoration: "none", background: "#17523a", borderRadius: "20px", padding: "26px", display: "flex", flexDirection: "column", gap: "10px"}}>
            <h3 style={{fontSize: "22px"}}>
              {"Join the support group"}
            </h3>
            <p style={{color: "#cfe0d6", lineHeight: "1.55", flex: "1"}}>
              {"Talk to people who understand, and hear directly from specialists."}
            </p>
            <span style={{display: "flex", alignItems: "center", gap: "10px", fontWeight: "600"}}>
              <span style={{width: "34px", height: "34px", borderRadius: "50%", background: "#f28c1b", display: "inline-flex", alignItems: "center", justifyContent: "center"}}>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {"Join now"}
            </span>
          </Link>
          <Link href="/volunteer" style={{textDecoration: "none", background: "#5e2075", borderRadius: "20px", padding: "26px", display: "flex", flexDirection: "column", gap: "10px"}}>
            <h3 style={{fontSize: "22px"}}>
              {"Volunteer with us"}
            </h3>
            <p style={{color: "#ead7f0", lineHeight: "1.55", flex: "1"}}>
              {"Give a few hours a month at events, as a patient buddy or as a translator."}
            </p>
            <span style={{display: "flex", alignItems: "center", gap: "10px", fontWeight: "600"}}>
              <span style={{width: "34px", height: "34px", borderRadius: "50%", background: "#f28c1b", display: "inline-flex", alignItems: "center", justifyContent: "center"}}>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {"Register"}
            </span>
          </Link>
          <Link href="/#contact" style={{textDecoration: "none", background: "#f3e5cc", color: "#123d2b", borderRadius: "20px", padding: "26px", display: "flex", flexDirection: "column", gap: "10px"}}>
            <h3 style={{fontSize: "22px", color: "#4a1660"}}>
              {"Partner with us"}
            </h3>
            <p style={{color: "#5b4a3a", lineHeight: "1.55", flex: "1"}}>
              {"Hospitals, companies and colleges can support awareness, training and patient care."}
            </p>
            <span style={{display: "flex", alignItems: "center", gap: "10px", fontWeight: "600", color: "#4a1660"}}>
              <span style={{width: "34px", height: "34px", borderRadius: "50%", background: "#5e2075", display: "inline-flex", alignItems: "center", justifyContent: "center"}}>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {"Get in touch"}
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
