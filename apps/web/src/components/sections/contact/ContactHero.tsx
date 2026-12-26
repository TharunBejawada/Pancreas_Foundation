export default function ContactHero() {
  return (
    <section style={{background: "#123d2b", color: "#fff", padding: "56px 0 60px"}}>
      <div className="wrap" style={{display: "flex", flexDirection: "column", gap: "18px"}}>
        <p style={{fontSize: "14px", color: "#cfe0d6"}}>
          {"Home › Contact us"}
        </p>
        <h1 style={{fontSize: "40px", lineHeight: "1.35", color: "#f3e5cc"}}>
          {"We're here to help"}
        </h1>
        <p style={{fontSize: "18px", lineHeight: "1.6", maxWidth: "680px", color: "rgba(255,255,255,.9)"}}>
          {"Whether you have a question about a diagnosis, need help finding a specialist, or want to join our work, our team is happy to hear from you. We can talk in English, Telugu and Hindi."}
        </p>
        <div style={{display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "10px"}}>
          <a href="#" style={{textDecoration: "none", flex: "1 1 260px", minWidth: "0", background: "rgba(255,255,255,.08)", border: "1px solid rgba(243,229,204,.2)", borderRadius: "18px", padding: "22px", display: "flex", gap: "16px", alignItems: "center"}}>
            <span style={{width: "52px", height: "52px", borderRadius: "14px", background: "rgba(255,255,255,.1)", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none"}}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#f28c1b" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
              </svg>
            </span>
            <span>
              <span style={{display: "block", fontSize: "14px", color: "#cfe0d6"}}>
                {"Call the helpline"}
              </span>
              <b style={{display: "block", fontSize: "20px", color: "#fff", fontWeight: "600"}}>
                {"1800 090 2345"}
              </b>
              <span style={{display: "block", fontSize: "14px", color: "#cfe0d6"}}>
                {"Toll-free, Monday to Saturday"}
              </span>
            </span>
          </a>
          <a href="#" style={{textDecoration: "none", flex: "1 1 260px", minWidth: "0", background: "rgba(255,255,255,.08)", border: "1px solid rgba(243,229,204,.2)", borderRadius: "18px", padding: "22px", display: "flex", gap: "16px", alignItems: "center"}}>
            <span style={{width: "52px", height: "52px", borderRadius: "14px", background: "rgba(255,255,255,.1)", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none"}}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#5fd394" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" />
                <path d="M9 8.5c0 3 2.5 6 6 6.5l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z" />
              </svg>
            </span>
            <span>
              <span style={{display: "block", fontSize: "14px", color: "#cfe0d6"}}>
                {"WhatsApp us"}
              </span>
              <b style={{display: "block", fontSize: "20px", color: "#fff", fontWeight: "600"}}>
                {"1800 090 2345"}
              </b>
              <span style={{display: "block", fontSize: "14px", color: "#cfe0d6"}}>
                {"We usually reply within a few hours"}
              </span>
            </span>
          </a>
          <a href="#" style={{textDecoration: "none", flex: "1 1 260px", minWidth: "0", background: "rgba(255,255,255,.08)", border: "1px solid rgba(243,229,204,.2)", borderRadius: "18px", padding: "22px", display: "flex", gap: "16px", alignItems: "center"}}>
            <span style={{width: "52px", height: "52px", borderRadius: "14px", background: "rgba(255,255,255,.1)", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none"}}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#e8c99a" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z" />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
            </span>
            <span>
              <span style={{display: "block", fontSize: "14px", color: "#cfe0d6"}}>
                {"Visit the foundation"}
              </span>
              <b style={{display: "block", fontSize: "20px", color: "#fff", fontWeight: "600"}}>
                {"xxxxxxxxxxxxxx, Hyderabad"}
              </b>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
