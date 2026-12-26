import Link from "next/link";

export default function Teams() {
  return (
    <section className="band" style={{background: "#f6ead7"}}>
      <div className="wrap">
        <h2 className="ul" style={{color: "#4a1660", fontSize: "40px", marginBottom: "10px"}}>
          {"Reach the right team"}
        </h2>
        <p className="lede" style={{color: "#5b4a3a"}}>
          {"Choose what you need and we will make sure it reaches the right person."}
        </p>
        <div className="grid" style={{gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))", gap: "20px", marginTop: "28px"}}>
          <Link href="/support" className="card" style={{textDecoration: "none", padding: "26px", display: "flex", flexDirection: "column", gap: "12px", borderTop: "4px solid #5e2075"}}>
            <span style={{width: "52px", height: "52px", borderRadius: "14px", background: "#f6ecf7", display: "inline-flex", alignItems: "center", justifyContent: "center"}}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#5e2075" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
              </svg>
            </span>
            <h3 style={{fontSize: "20px", color: "#123d2b"}}>
              {"Patient support"}
            </h3>
            <p style={{fontSize: "16px", lineHeight: "1.6", color: "#4a5a52", flex: "1"}}>
              {"Questions about symptoms, tests, treatment or costs."}
            </p>
            <span style={{fontWeight: "600", color: "#5e2075", fontSize: "16px"}}>
              {"Talk to patient support ›"}
            </span>
          </Link>
          <Link href="/second-opinion" className="card" style={{textDecoration: "none", padding: "26px", display: "flex", flexDirection: "column", gap: "12px", borderTop: "4px solid #5e2075"}}>
            <span style={{width: "52px", height: "52px", borderRadius: "14px", background: "#f6ecf7", display: "inline-flex", alignItems: "center", justifyContent: "center"}}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#5e2075" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 3v6a4 4 0 0 0 8 0V3" />
                <path d="M10 13v2a5 5 0 0 0 10 0v-2" />
                <circle cx="20" cy="11" r="2" />
              </svg>
            </span>
            <h3 style={{fontSize: "20px", color: "#123d2b"}}>
              {"Second opinion"}
            </h3>
            <p style={{fontSize: "16px", lineHeight: "1.6", color: "#4a5a52", flex: "1"}}>
              {"Send your reports for review by our specialist panel."}
            </p>
            <span style={{fontWeight: "600", color: "#5e2075", fontSize: "16px"}}>
              {"Request a second opinion ›"}
            </span>
          </Link>
          <Link href="/#doctors" className="card" style={{textDecoration: "none", padding: "26px", display: "flex", flexDirection: "column", gap: "12px", borderTop: "4px solid #5e2075"}}>
            <span style={{width: "52px", height: "52px", borderRadius: "14px", background: "#f6ecf7", display: "inline-flex", alignItems: "center", justifyContent: "center"}}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#5e2075" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 9l10-5 10 5-10 5z" />
                <path d="M6 11v5c3 2 9 2 12 0v-5" />
              </svg>
            </span>
            <h3 style={{fontSize: "20px", color: "#123d2b"}}>
              {"Doctors and training"}
            </h3>
            <p style={{fontSize: "16px", lineHeight: "1.6", color: "#4a5a52", flex: "1"}}>
              {"CME, webinars, referrals and joining the expert panel."}
            </p>
            <span style={{fontWeight: "600", color: "#5e2075", fontSize: "16px"}}>
              {"For doctors ›"}
            </span>
          </Link>
          <Link href="/volunteer" className="card" style={{textDecoration: "none", padding: "26px", display: "flex", flexDirection: "column", gap: "12px", borderTop: "4px solid #5e2075"}}>
            <span style={{width: "52px", height: "52px", borderRadius: "14px", background: "#f6ecf7", display: "inline-flex", alignItems: "center", justifyContent: "center"}}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#5e2075" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z" />
              </svg>
            </span>
            <h3 style={{fontSize: "20px", color: "#123d2b"}}>
              {"Volunteering and partnerships"}
            </h3>
            <p style={{fontSize: "16px", lineHeight: "1.6", color: "#4a5a52", flex: "1"}}>
              {"Give your time, or partner with us as a hospital, company or college."}
            </p>
            <span style={{fontWeight: "600", color: "#5e2075", fontSize: "16px"}}>
              {"Get involved ›"}
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
