import Link from "next/link";

export default function PatientStories() {
  return (
    <section id="stories" className="band" style={{background: "#f6ead7"}}>
      <div className="wrap">
        <div style={{display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "16px", flexWrap: "wrap"}}>
          <div>
            <h2 className="ul" style={{color: "#4a1660", fontSize: "40px", marginBottom: "6px"}}>
              {"Patient stories"}
            </h2>
            <p className="lede" style={{color: "#5b4a3a"}}>
              {"Real recovery journeys, shared with written consent. "}
              <span style={{fontSize: "13px", opacity: ".8"}}>
                {"(Sample stories for the design preview.)"}
              </span>
            </p>
          </div>
          <Link className="btn" href="/support" style={{border: "2px solid #5e2075", color: "#5e2075"}}>
            {"Read all stories"}
          </Link>
        </div>
        <div className="grid" style={{gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: "24px", marginTop: "28px"}}>
          <figure style={{margin: "0", background: "#fff", color: "#123d2b", borderRadius: "18px", padding: "26px", display: "flex", flexDirection: "column", gap: "12px", borderLeft: "5px solid #5e2075", boxShadow: "0 4px 18px rgba(94,32,117,.08)"}}>
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
              <svg width="34" height="26" viewBox="0 0 34 26" aria-hidden="true">
                <path d="M0 26V15C0 6 5 1 13 0v5c-4 1-6 4-6 9h6v12zm20 0V15c0-9 5-14 13-15v5c-4 1-6 4-6 9h6v12z" fill="#9b30c0" opacity=".35" />
              </svg>
              <span className="tag">
                {"Pancreatitis"}
              </span>
            </div>
            <h3 style={{fontSize: "20px", color: "#4a1660"}}>
              {"Back in the classroom after three attacks"}
            </h3>
            <blockquote style={{margin: "0", color: "#4a5a52", lineHeight: "1.6", fontSize: "15px", flex: "1"}}>
              {"“After my third attack, the team finally found the cause: gallstones. Once my gallbladder was removed the attacks stopped, and I am teaching again.”"}
            </blockquote>
            <figcaption style={{display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", fontWeight: "600", color: "#123d2b"}}>
              <span style={{width: "36px", height: "36px", borderRadius: "50%", background: "#efdcbc", color: "#7a5426", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: "700"}}>
                {"S"}
              </span>
              {"Sunitha, 42, Warangal"}
            </figcaption>
          </figure>
          <figure style={{margin: "0", background: "#fff", color: "#123d2b", borderRadius: "18px", padding: "26px", display: "flex", flexDirection: "column", gap: "12px", borderLeft: "5px solid #5e2075", boxShadow: "0 4px 18px rgba(94,32,117,.08)"}}>
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
              <svg width="34" height="26" viewBox="0 0 34 26" aria-hidden="true">
                <path d="M0 26V15C0 6 5 1 13 0v5c-4 1-6 4-6 9h6v12zm20 0V15c0-9 5-14 13-15v5c-4 1-6 4-6 9h6v12z" fill="#9b30c0" opacity=".35" />
              </svg>
              <span className="tag">
                {"Robotic surgery"}
              </span>
            </div>
            <h3 style={{fontSize: "20px", color: "#4a1660"}}>
              {"Small scars and a quicker recovery"}
            </h3>
            <blockquote style={{margin: "0", color: "#4a5a52", lineHeight: "1.6", fontSize: "15px", flex: "1"}}>
              {"“I was frightened when a scan showed a cyst on my pancreas. The surgeon explained every option calmly, and after robotic surgery I was walking the next day.”"}
            </blockquote>
            <figcaption style={{display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", fontWeight: "600", color: "#123d2b"}}>
              <span style={{width: "36px", height: "36px", borderRadius: "50%", background: "#efdcbc", color: "#7a5426", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: "700"}}>
                {"R"}
              </span>
              {"Ramesh, 56, Hyderabad"}
            </figcaption>
          </figure>
          <figure style={{margin: "0", background: "#fff", color: "#123d2b", borderRadius: "18px", padding: "26px", display: "flex", flexDirection: "column", gap: "12px", borderLeft: "5px solid #5e2075", boxShadow: "0 4px 18px rgba(94,32,117,.08)"}}>
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
              <svg width="34" height="26" viewBox="0 0 34 26" aria-hidden="true">
                <path d="M0 26V15C0 6 5 1 13 0v5c-4 1-6 4-6 9h6v12zm20 0V15c0-9 5-14 13-15v5c-4 1-6 4-6 9h6v12z" fill="#9b30c0" opacity=".35" />
              </svg>
              <span className="tag">
                {"Pancreas transplant"}
              </span>
            </div>
            <h3 style={{fontSize: "20px", color: "#4a1660"}}>
              {"A life without insulin injections"}
            </h3>
            <blockquote style={{margin: "0", color: "#4a5a52", lineHeight: "1.6", fontSize: "15px", flex: "1"}}>
              {"“Twenty years of type 1 diabetes had worn me down. The transplant gave me a second chance, and the support group helped my family through every step.”"}
            </blockquote>
            <figcaption style={{display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", fontWeight: "600", color: "#123d2b"}}>
              <span style={{width: "36px", height: "36px", borderRadius: "50%", background: "#efdcbc", color: "#7a5426", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: "700"}}>
                {"P"}
              </span>
              {"Priya, 34, Vijayawada"}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
