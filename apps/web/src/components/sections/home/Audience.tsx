import Link from "next/link";

export default function Audience() {
  return (
    <section id="who" className="band" style={{background: "#f6ead7"}}>
      <div className="wrap">
        <h2 className="ul" style={{fontSize: "36px", color: "#123d2b"}}>
          {"What brings you here?"}
        </h2>
        <p style={{fontSize: "19px", fontWeight: "500", marginTop: "18px"}}>
          {"Tell us who you are, and we'll help you find the right place to start."}
        </p>
        <div className="grid" style={{gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: "24px", marginTop: "36px"}}>
          <Link href="/conditions" className="card" style={{display: "flex", flexDirection: "column", gap: "12px", textDecoration: "none", padding: "28px", background: "#fff", borderTop: "4px solid #5e2075"}}>
            <b style={{fontSize: "20px", fontWeight: "600", color: "#123d2b", lineHeight: "1.35"}}>
              {"I'm a patient or caregiver"}
            </b>
            <span style={{fontSize: "15px", lineHeight: "1.6", color: "#4a5a52", flex: "1"}}>
              {"Understand a diagnosis, learn about treatment options, download guides and connect with others who understand."}
            </span>
            <span style={{display: "flex", alignItems: "center", gap: "10px", fontWeight: "600", fontSize: "15px", color: "#7f2a8a"}}>
              <span style={{width: "34px", height: "34px", borderRadius: "50%", background: "#7f2a8a", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none"}}>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {"Start here"}
            </span>
          </Link>
          <a href="#doctors" className="card" style={{display: "flex", flexDirection: "column", gap: "12px", textDecoration: "none", padding: "28px", background: "#fff", borderTop: "4px solid #5e2075"}}>
            <b style={{fontSize: "20px", fontWeight: "600", color: "#123d2b", lineHeight: "1.35"}}>
              {"I'm a medical professional"}
            </b>
            <span style={{fontSize: "15px", lineHeight: "1.6", color: "#4a5a52", flex: "1"}}>
              {"Find CME programmes, webinars, clinical updates and case discussions, or refer a patient."}
            </span>
            <span style={{display: "flex", alignItems: "center", gap: "10px", fontWeight: "600", fontSize: "15px", color: "#7f2a8a"}}>
              <span style={{width: "34px", height: "34px", borderRadius: "50%", background: "#7f2a8a", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none"}}>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {"For doctors"}
            </span>
          </a>
          <Link href="/volunteer" className="card" style={{display: "flex", flexDirection: "column", gap: "12px", textDecoration: "none", padding: "28px", background: "#fff", borderTop: "4px solid #5e2075"}}>
            <b style={{fontSize: "20px", fontWeight: "600", color: "#123d2b", lineHeight: "1.35"}}>
              {"I want to get involved"}
            </b>
            <span style={{fontSize: "15px", lineHeight: "1.6", color: "#4a5a52", flex: "1"}}>
              {"Volunteer, support awareness campaigns, or partner with the foundation to help patients."}
            </span>
            <span style={{display: "flex", alignItems: "center", gap: "10px", fontWeight: "600", fontSize: "15px", color: "#7f2a8a"}}>
              <span style={{width: "34px", height: "34px", borderRadius: "50%", background: "#7f2a8a", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none"}}>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {"Get involved"}
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
